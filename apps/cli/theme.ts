import type { WriteStream } from "node:tty";

type Environment = Readonly<Record<string, string | undefined>>;

const reset = "\u001b[0m";

export type TerminalTheme = ReturnType<typeof createTerminalTheme>;

export function createTerminalTheme(
  stream: Pick<WriteStream, "isTTY">,
  environment: Environment = process.env,
) {
  const enabled = environment.NO_COLOR === undefined
    && environment.TERM !== "dumb"
    && (environment.FORCE_COLOR !== undefined ? environment.FORCE_COLOR !== "0" : Boolean(stream.isTTY));

  const color = (code: string) => (value: string) => enabled ? `\u001b[${code}m${value}${reset}` : value;

  return {
    enabled,
    accent: color("38;2;111;143;232"),
    code: color("38;2;111;143;232"),
    primary: color("38;2;255;255;255"),
    soft: color("38;2;163;163;163"),
    faint: color("38;2;107;107;107"),
    error: color("38;2;255;138;125"),
    bold: color("1"),
  };
}

export function renderAgentContent(content: string, theme: TerminalTheme): string {
  const codePattern = /```(?:[^\n`]*)\n?([\s\S]*?)```|`([^`\n]+)`/g;
  let rendered = "";
  let cursor = 0;

  for (const match of content.matchAll(codePattern)) {
    const index = match.index ?? 0;
    rendered += renderProse(content.slice(cursor, index), theme);
    const code = match[1] ?? match[2] ?? "";
    rendered += theme.code(code.replace(/\n$/, ""));
    cursor = index + match[0].length;
  }

  return rendered + renderProse(content.slice(cursor), theme);
}

function renderProse(text: string, theme: TerminalTheme): string {
  if (!text) return "";
  return text
    .split("\n")
    .map((line) => {
      const heading = line.match(/^#{1,3}\s+(.+)$/);
      if (heading) {
        return theme.primary(theme.bold(stripInlineBold(heading[1]!)));
      }
      return renderInlineBold(line, theme);
    })
    .join("\n");
}

function renderInlineBold(line: string, theme: TerminalTheme): string {
  const boldPattern = /\*\*([^*\n]+)\*\*/g;
  let out = "";
  let cursor = 0;

  for (const match of line.matchAll(boldPattern)) {
    const index = match.index ?? 0;
    const before = line.slice(cursor, index);
    if (before) out += theme.soft(before);
    out += theme.primary(theme.bold(match[1]!));
    cursor = index + match[0].length;
  }

  const tail = line.slice(cursor);
  if (tail) out += theme.soft(tail);
  return out;
}

function stripInlineBold(text: string): string {
  return text.replace(/\*\*([^*\n]+)\*\*/g, "$1");
}
