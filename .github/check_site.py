"""Check the static homepage locally or compare it with the production domain."""
import argparse
from html.parser import HTMLParser
from pathlib import Path
import subprocess
import time
from urllib.parse import quote, unquote, urlsplit
from urllib.request import urlopen

ROOT = Path(__file__).resolve().parents[1]
ORIGIN = "https://wzd.sh/"


class Homepage(HTMLParser):
    def __init__(self):
        super().__init__()
        self.tags = set()
        self.ids = set()
        self.links = set()

    def handle_starttag(self, tag, attrs):
        self.tags.add(tag)
        for name, value in attrs:
            if name == "id":
                self.ids.add(value)
            if name in ("href", "src") and value:
                self.links.add(value)


def check_files():
    page = Homepage()
    page.feed((ROOT / "index.html").read_text(encoding="utf-8"))
    page.close()
    if not {"title", "h1", "main"} <= page.tags:
        raise ValueError("Homepage needs a title, main content and a heading")
    files = {"index.html"}
    for link in page.links:
        url = urlsplit(link)
        if url.scheme or url.netloc:
            continue
        if url.path in ("", "/", "/index.html", "index.html"):
            if url.fragment and unquote(url.fragment) not in page.ids:
                raise ValueError(f"Missing homepage anchor {link}")
            continue
        path = (ROOT / unquote(url.path).lstrip("/")).resolve()
        if not path.is_relative_to(ROOT) or not path.is_file():
            raise ValueError(f"Missing or invalid homepage file {link}")
        files.add(path.relative_to(ROOT).as_posix())

    # Include self-hosted fonts and images referenced indirectly by CSS or JS.
    for path in (ROOT / "assets").rglob("*"):
        if path.is_file() and path.suffix.lower() != ".txt":
            files.add(path.relative_to(ROOT).as_posix())
    for name in sorted(files):
        path = ROOT / name
        if not path.resolve().is_relative_to(ROOT) or not path.stat().st_size:
            raise ValueError(f"Invalid or empty file {name}")
        if path.suffix in (".js", ".mjs"):
            subprocess.run(["node", "--check", str(path)], check=True)
    return files


def check_live(files):
    for name in sorted(files, key=lambda f: (f != "index.html", f)):
        url = ORIGIN if name == "index.html" else ORIGIN + quote(name)
        expected = (ROOT / name).read_bytes()
        with urlopen(url, timeout=10) as response:
            if response.status != 200 or response.url != url:
                raise ValueError(f"Unexpected response for {url}")
            if response.read(len(expected) + 1) != expected:
                raise ValueError(f"Content mismatch at {url}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--live", action="store_true")
    args = parser.parse_args()
    files = check_files()
    print(f"Validated {len(files)} local files", flush=True)
    if args.live:
        deadline = time.monotonic() + 300
        while True:
            try:
                check_live(files)
                print(f"Verified {len(files)} files on {ORIGIN}")
                break
            except (OSError, ValueError) as exc:
                if time.monotonic() >= deadline:
                    raise
                print(f"Waiting for production. {exc}", flush=True)
                time.sleep(10)
