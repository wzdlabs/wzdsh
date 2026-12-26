/*! Three.js 0.180.0 · browser subset bundled with Bun 1.3.14
 * Entry: export { WebGLRenderer, PerspectiveCamera, BufferGeometry, BufferAttribute,
 * ShaderMaterial, Points, Scene, AdditiveBlending } from "three";
 * Build: bun build three-entry.js --target browser --minify
The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
var iQ="180";var oQ=0,Q7=1,aQ=2;var $7=1,rQ=2,d0=3,i8=0,P0=1,l0=2,U8=0,D9=1,r9=2,Z7=3,W7=4,tQ=5,o8=100,eQ=101,J$=102,Q$=103,$$=104,Z$=200,W$=201,K$=202,H$=203,Y$=204,X$=205,U$=206,G$=207,E$=208,N$=209,q$=210,D$=211,O$=212,R$=213,F$=214,t9=0,e9=1,J6=2,O9=3,Q6=4,$6=5,Z6=6,W6=7,M$=0,k$=1,L$=2,Q8=0,V$=1,z$=2,B$=3,I$=4,_$=5,w$=6,C$=7;var a8=301,L8=302,K6=303,H6=304,R9=306,P$=1000,A$=1001,T$=1002,r8=1003,S$=1004;var F9=1005;var V8=1006,Y6=1007;var t8=1008;var G8=1009,j$=1010,y$=1011,M9=1012,K7=1013,e8=1014,E8=1015,k9=1016,H7=1017,Y7=1018,J9=1020,v$=35902,f$=35899,b$=1021,h$=1022,u0=1023,X6=1026,L9=1027,x$=1028,X7=1029,g$=1030,U7=1031;var G7=1033,U6=33776,G6=33777,E6=33778,N6=33779,E7=35840,N7=35841,q7=35842,D7=35843,O7=36196,R7=37492,F7=37496,M7=37808,k7=37809,L7=37810,V7=37811,z7=37812,B7=37813,I7=37814,_7=37815,w7=37816,C7=37817,P7=37818,A7=37819,T7=37820,S7=37821,j7=36492,y7=36494,v7=36495,f7=36283,b7=36284,h7=36285,x7=36286;var p$=3201;var m$=0,d$=1,z8="",l$="srgb",V9="srgb-linear",g7="linear",aJ="srgb";var u$=512,c$=513,n$=514,p7=515,s$=516,i$=517,o$=518,a$=519;var m7="300 es",d7=2000;class N8{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){let $=this._listeners;if($===void 0)return!1;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){let $=this._listeners;if($===void 0)return;let Z=$[J];if(Z!==void 0){let W=Z.indexOf(Q);if(W!==-1)Z.splice(W,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let $=Q[J.type];if($!==void 0){J.target=this;let Z=$.slice(0);for(let W=0,K=Z.length;W<K;W++)Z[W].call(this,J);J.target=null}}}var D0=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var S6=Math.PI/180,a9=180/Math.PI;function z9(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,Z=Math.random()*4294967295|0;return(D0[J&255]+D0[J>>8&255]+D0[J>>16&255]+D0[J>>24&255]+"-"+D0[Q&255]+D0[Q>>8&255]+"-"+D0[Q>>16&15|64]+D0[Q>>24&255]+"-"+D0[$&63|128]+D0[$>>8&255]+"-"+D0[$>>16&255]+D0[$>>24&255]+D0[Z&255]+D0[Z>>8&255]+D0[Z>>16&255]+D0[Z>>24&255]).toLowerCase()}function gJ(J,Q,$){return Math.max(Q,Math.min($,J))}function cZ(J,Q){return(J%Q+Q)%Q}function j6(J,Q,$){return(1-$)*J+$*Q}function X9(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return J/4294967295;case Uint16Array:return J/65535;case Uint8Array:return J/255;case Int32Array:return Math.max(J/2147483647,-1);case Int16Array:return Math.max(J/32767,-1);case Int8Array:return Math.max(J/127,-1);default:throw Error("Invalid component type.")}}function V0(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return Math.round(J*4294967295);case Uint16Array:return Math.round(J*65535);case Uint8Array:return Math.round(J*255);case Int32Array:return Math.round(J*2147483647);case Int16Array:return Math.round(J*32767);case Int8Array:return Math.round(J*127);default:throw Error("Invalid component type.")}}class cJ{constructor(J=0,Q=0){cJ.prototype.isVector2=!0,this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,Z=J.elements;return this.x=Z[0]*Q+Z[3]*$+Z[6],this.y=Z[1]*Q+Z[4]*$+Z[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=gJ(this.x,J.x,Q.x),this.y=gJ(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=gJ(this.x,J,Q),this.y=gJ(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(gJ($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(gJ($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),W=this.x-J.x,K=this.y-J.y;return this.x=W*$-K*Z+J.x,this.y=W*Z+K*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class q8{constructor(J=0,Q=0,$=0,Z=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=Z}static slerpFlat(J,Q,$,Z,W,K,Y){let H=$[Z+0],X=$[Z+1],U=$[Z+2],G=$[Z+3],E=W[K+0],N=W[K+1],R=W[K+2],L=W[K+3];if(Y===0){J[Q+0]=H,J[Q+1]=X,J[Q+2]=U,J[Q+3]=G;return}if(Y===1){J[Q+0]=E,J[Q+1]=N,J[Q+2]=R,J[Q+3]=L;return}if(G!==L||H!==E||X!==N||U!==R){let M=1-Y,q=H*E+X*N+U*R+G*L,D=q>=0?1:-1,A=1-q*q;if(A>Number.EPSILON){let _=Math.sqrt(A),v=Math.atan2(_,q*D);M=Math.sin(M*v)/_,Y=Math.sin(Y*v)/_}let V=Y*D;if(H=H*M+E*V,X=X*M+N*V,U=U*M+R*V,G=G*M+L*V,M===1-Y){let _=1/Math.sqrt(H*H+X*X+U*U+G*G);H*=_,X*=_,U*=_,G*=_}}J[Q]=H,J[Q+1]=X,J[Q+2]=U,J[Q+3]=G}static multiplyQuaternionsFlat(J,Q,$,Z,W,K){let Y=$[Z],H=$[Z+1],X=$[Z+2],U=$[Z+3],G=W[K],E=W[K+1],N=W[K+2],R=W[K+3];return J[Q]=Y*R+U*G+H*N-X*E,J[Q+1]=H*R+U*E+X*G-Y*N,J[Q+2]=X*R+U*N+Y*E-H*G,J[Q+3]=U*R-Y*G-H*E-X*N,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,Z){return this._x=J,this._y=Q,this._z=$,this._w=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:Z,_z:W,_order:K}=J,Y=Math.cos,H=Math.sin,X=Y($/2),U=Y(Z/2),G=Y(W/2),E=H($/2),N=H(Z/2),R=H(W/2);switch(K){case"XYZ":this._x=E*U*G+X*N*R,this._y=X*N*G-E*U*R,this._z=X*U*R+E*N*G,this._w=X*U*G-E*N*R;break;case"YXZ":this._x=E*U*G+X*N*R,this._y=X*N*G-E*U*R,this._z=X*U*R-E*N*G,this._w=X*U*G+E*N*R;break;case"ZXY":this._x=E*U*G-X*N*R,this._y=X*N*G+E*U*R,this._z=X*U*R+E*N*G,this._w=X*U*G-E*N*R;break;case"ZYX":this._x=E*U*G-X*N*R,this._y=X*N*G+E*U*R,this._z=X*U*R-E*N*G,this._w=X*U*G+E*N*R;break;case"YZX":this._x=E*U*G+X*N*R,this._y=X*N*G+E*U*R,this._z=X*U*R-E*N*G,this._w=X*U*G-E*N*R;break;case"XZY":this._x=E*U*G-X*N*R,this._y=X*N*G-E*U*R,this._z=X*U*R+E*N*G,this._w=X*U*G+E*N*R;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+K)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,Z=Math.sin($);return this._x=J.x*Z,this._y=J.y*Z,this._z=J.z*Z,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],Z=Q[4],W=Q[8],K=Q[1],Y=Q[5],H=Q[9],X=Q[2],U=Q[6],G=Q[10],E=$+Y+G;if(E>0){let N=0.5/Math.sqrt(E+1);this._w=0.25/N,this._x=(U-H)*N,this._y=(W-X)*N,this._z=(K-Z)*N}else if($>Y&&$>G){let N=2*Math.sqrt(1+$-Y-G);this._w=(U-H)/N,this._x=0.25*N,this._y=(Z+K)/N,this._z=(W+X)/N}else if(Y>G){let N=2*Math.sqrt(1+Y-$-G);this._w=(W-X)/N,this._x=(Z+K)/N,this._y=0.25*N,this._z=(H+U)/N}else{let N=2*Math.sqrt(1+G-$-Y);this._w=(K-Z)/N,this._x=(W+X)/N,this._y=(H+U)/N,this._z=0.25*N}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<0.00000001)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(gJ(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let Z=Math.min(1,Q/$);return this.slerp(J,Z),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:Z,_z:W,_w:K}=J,Y=Q._x,H=Q._y,X=Q._z,U=Q._w;return this._x=$*U+K*Y+Z*X-W*H,this._y=Z*U+K*H+W*Y-$*X,this._z=W*U+K*X+$*H-Z*Y,this._w=K*U-$*Y-Z*H-W*X,this._onChangeCallback(),this}slerp(J,Q){if(Q===0)return this;if(Q===1)return this.copy(J);let $=this._x,Z=this._y,W=this._z,K=this._w,Y=K*J._w+$*J._x+Z*J._y+W*J._z;if(Y<0)this._w=-J._w,this._x=-J._x,this._y=-J._y,this._z=-J._z,Y=-Y;else this.copy(J);if(Y>=1)return this._w=K,this._x=$,this._y=Z,this._z=W,this;let H=1-Y*Y;if(H<=Number.EPSILON){let N=1-Q;return this._w=N*K+Q*this._w,this._x=N*$+Q*this._x,this._y=N*Z+Q*this._y,this._z=N*W+Q*this._z,this.normalize(),this}let X=Math.sqrt(H),U=Math.atan2(X,Y),G=Math.sin((1-Q)*U)/X,E=Math.sin(Q*U)/X;return this._w=K*G+this._w*E,this._x=$*G+this._x*E,this._y=Z*G+this._y*E,this._z=W*G+this._z*E,this._onChangeCallback(),this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),Z=Math.sqrt(1-$),W=Math.sqrt($);return this.set(Z*Math.sin(J),Z*Math.cos(J),W*Math.sin(Q),W*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class f{constructor(J=0,Q=0,$=0){f.prototype.isVector3=!0,this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(AQ.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(AQ.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,Z=this.z,W=J.elements;return this.x=W[0]*Q+W[3]*$+W[6]*Z,this.y=W[1]*Q+W[4]*$+W[7]*Z,this.z=W[2]*Q+W[5]*$+W[8]*Z,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,W=J.elements,K=1/(W[3]*Q+W[7]*$+W[11]*Z+W[15]);return this.x=(W[0]*Q+W[4]*$+W[8]*Z+W[12])*K,this.y=(W[1]*Q+W[5]*$+W[9]*Z+W[13])*K,this.z=(W[2]*Q+W[6]*$+W[10]*Z+W[14])*K,this}applyQuaternion(J){let Q=this.x,$=this.y,Z=this.z,W=J.x,K=J.y,Y=J.z,H=J.w,X=2*(K*Z-Y*$),U=2*(Y*Q-W*Z),G=2*(W*$-K*Q);return this.x=Q+H*X+K*G-Y*U,this.y=$+H*U+Y*X-W*G,this.z=Z+H*G+W*U-K*X,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,Z=this.z,W=J.elements;return this.x=W[0]*Q+W[4]*$+W[8]*Z,this.y=W[1]*Q+W[5]*$+W[9]*Z,this.z=W[2]*Q+W[6]*$+W[10]*Z,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=gJ(this.x,J.x,Q.x),this.y=gJ(this.y,J.y,Q.y),this.z=gJ(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=gJ(this.x,J,Q),this.y=gJ(this.y,J,Q),this.z=gJ(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(gJ($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:Z,z:W}=J,K=Q.x,Y=Q.y,H=Q.z;return this.x=Z*H-W*Y,this.y=W*K-$*H,this.z=$*Y-Z*K,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return y6.copy(this).projectOnVector(J),this.sub(y6)}reflect(J){return this.sub(y6.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(gJ($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,Z=this.z-J.z;return Q*Q+$*$+Z*Z}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let Z=Math.sin(Q)*J;return this.x=Z*Math.sin($),this.y=Math.cos(Q)*J,this.z=Z*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),Z=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=Z,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var y6=new f,AQ=new q8;class vJ{constructor(J,Q,$,Z,W,K,Y,H,X){if(vJ.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,W,K,Y,H,X)}set(J,Q,$,Z,W,K,Y,H,X){let U=this.elements;return U[0]=J,U[1]=Z,U[2]=Y,U[3]=Q,U[4]=W,U[5]=H,U[6]=$,U[7]=K,U[8]=X,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,W=this.elements,K=$[0],Y=$[3],H=$[6],X=$[1],U=$[4],G=$[7],E=$[2],N=$[5],R=$[8],L=Z[0],M=Z[3],q=Z[6],D=Z[1],A=Z[4],V=Z[7],_=Z[2],v=Z[5],C=Z[8];return W[0]=K*L+Y*D+H*_,W[3]=K*M+Y*A+H*v,W[6]=K*q+Y*V+H*C,W[1]=X*L+U*D+G*_,W[4]=X*M+U*A+G*v,W[7]=X*q+U*V+G*C,W[2]=E*L+N*D+R*_,W[5]=E*M+N*A+R*v,W[8]=E*q+N*V+R*C,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],W=J[3],K=J[4],Y=J[5],H=J[6],X=J[7],U=J[8];return Q*K*U-Q*Y*X-$*W*U+$*Y*H+Z*W*X-Z*K*H}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],W=J[3],K=J[4],Y=J[5],H=J[6],X=J[7],U=J[8],G=U*K-Y*X,E=Y*H-U*W,N=X*W-K*H,R=Q*G+$*E+Z*N;if(R===0)return this.set(0,0,0,0,0,0,0,0,0);let L=1/R;return J[0]=G*L,J[1]=(Z*X-U*$)*L,J[2]=(Y*$-Z*K)*L,J[3]=E*L,J[4]=(U*Q-Z*H)*L,J[5]=(Z*W-Y*Q)*L,J[6]=N*L,J[7]=($*H-X*Q)*L,J[8]=(K*Q-$*W)*L,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,Z,W,K,Y){let H=Math.cos(W),X=Math.sin(W);return this.set($*H,$*X,-$*(H*K+X*Y)+K+J,-Z*X,Z*H,-Z*(-X*K+H*Y)+Y+Q,0,0,1),this}scale(J,Q){return this.premultiply(v6.makeScale(J,Q)),this}rotate(J){return this.premultiply(v6.makeRotation(-J)),this}translate(J,Q){return this.premultiply(v6.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<9;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var v6=new vJ;function l7(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}function q9(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function r$(){let J=q9("canvas");return J.style.display="block",J}var TQ={};function s8(J){if(J in TQ)return;TQ[J]=!0,console.warn(J)}function t$(J,Q,$){return new Promise(function(Z,W){function K(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:W();break;case J.TIMEOUT_EXPIRED:setTimeout(K,$);break;default:Z()}}setTimeout(K,$)})}var SQ=new vJ().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),jQ=new vJ().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function nZ(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(W,K,Y){if(this.enabled===!1||K===Y||!K||!Y)return W;if(this.spaces[K].transfer==="srgb")W.r=e0(W.r),W.g=e0(W.g),W.b=e0(W.b);if(this.spaces[K].primaries!==this.spaces[Y].primaries)W.applyMatrix3(this.spaces[K].toXYZ),W.applyMatrix3(this.spaces[Y].fromXYZ);if(this.spaces[Y].transfer==="srgb")W.r=n8(W.r),W.g=n8(W.g),W.b=n8(W.b);return W},workingToColorSpace:function(W,K){return this.convert(W,this.workingColorSpace,K)},colorSpaceToWorking:function(W,K){return this.convert(W,K,this.workingColorSpace)},getPrimaries:function(W){return this.spaces[W].primaries},getTransfer:function(W){if(W==="")return"linear";return this.spaces[W].transfer},getToneMappingMode:function(W){return this.spaces[W].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(W,K=this.workingColorSpace){return W.fromArray(this.spaces[K].luminanceCoefficients)},define:function(W){Object.assign(this.spaces,W)},_getMatrix:function(W,K,Y){return W.copy(this.spaces[K].toXYZ).multiply(this.spaces[Y].fromXYZ)},_getDrawingBufferColorSpace:function(W){return this.spaces[W].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(W=this.workingColorSpace){return this.spaces[W].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(W,K){return s8("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),J.workingToColorSpace(W,K)},toWorkingColorSpace:function(W,K){return s8("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),J.colorSpaceToWorking(W,K)}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],Z=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:Z,transfer:"linear",toXYZ:SQ,fromXYZ:jQ,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:Z,transfer:"srgb",toXYZ:SQ,fromXYZ:jQ,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var pJ=nZ();function e0(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function n8(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var y8;class u7{static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let $;if(J instanceof HTMLCanvasElement)$=J;else{if(y8===void 0)y8=q9("canvas");y8.width=J.width,y8.height=J.height;let Z=y8.getContext("2d");if(J instanceof ImageData)Z.putImageData(J,0,0);else Z.drawImage(J,0,0,J.width,J.height);$=y8}return $.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Q=q9("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let Z=$.getImageData(0,0,J.width,J.height),W=Z.data;for(let K=0;K<W.length;K++)W[K]=e0(W[K]/255)*255;return $.putImageData(Z,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(e0(Q[$]/255)*255);else Q[$]=e0(Q[$]);return{data:Q,width:J.width,height:J.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var sZ=0;class B9{constructor(J=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sZ++}),this.uuid=z9(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement<"u"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(Q instanceof VideoFrame)J.set(Q.displayHeight,Q.displayWidth,0);else if(Q!==null)J.set(Q.width,Q.height,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},Z=this.data;if(Z!==null){let W;if(Array.isArray(Z)){W=[];for(let K=0,Y=Z.length;K<Y;K++)if(Z[K].isDataTexture)W.push(f6(Z[K].image));else W.push(f6(Z[K]))}else W=f6(Z);$.url=W}if(!Q)J.images[this.uuid]=$;return $}}function f6(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return u7.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var iZ=0,b6=new f;class M0 extends N8{constructor(J=M0.DEFAULT_IMAGE,Q=M0.DEFAULT_MAPPING,$=1001,Z=1001,W=1006,K=1008,Y=1023,H=1009,X=M0.DEFAULT_ANISOTROPY,U=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:iZ++}),this.uuid=z9(),this.name="",this.source=new B9(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=Z,this.magFilter=W,this.minFilter=K,this.anisotropy=X,this.format=Y,this.internalFormat=null,this.type=H,this.offset=new cJ(0,0),this.repeat=new cJ(1,1),this.center=new cJ(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vJ,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=U,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0}get width(){return this.source.getSize(b6).x}get height(){return this.source.getSize(b6).y}get depth(){return this.source.getSize(b6).z}get image(){return this.source.data}set image(J=null){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let $=J[Q];if($===void 0){console.warn(`THREE.Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let Z=this[Q];if(Z===void 0){console.warn(`THREE.Texture.setValues(): property '${Q}' does not exist.`);continue}if(Z&&$&&(Z.isVector2&&$.isVector2))Z.copy($);else if(Z&&$&&(Z.isVector3&&$.isVector3))Z.copy($);else if(Z&&$&&(Z.isMatrix3&&$.isMatrix3))Z.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}M0.DEFAULT_IMAGE=null;M0.DEFAULT_MAPPING=300;M0.DEFAULT_ANISOTROPY=1;class Z0{constructor(J=0,Q=0,$=0,Z=1){Z0.prototype.isVector4=!0,this.x=J,this.y=Q,this.z=$,this.w=Z}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,Z){return this.x=J,this.y=Q,this.z=$,this.w=Z,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,W=this.w,K=J.elements;return this.x=K[0]*Q+K[4]*$+K[8]*Z+K[12]*W,this.y=K[1]*Q+K[5]*$+K[9]*Z+K[13]*W,this.z=K[2]*Q+K[6]*$+K[10]*Z+K[14]*W,this.w=K[3]*Q+K[7]*$+K[11]*Z+K[15]*W,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Q=Math.sqrt(1-J.w*J.w);if(Q<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Q,this.y=J.y/Q,this.z=J.z/Q;return this}setAxisAngleFromRotationMatrix(J){let Q,$,Z,W,K=0.01,Y=0.1,H=J.elements,X=H[0],U=H[4],G=H[8],E=H[1],N=H[5],R=H[9],L=H[2],M=H[6],q=H[10];if(Math.abs(U-E)<0.01&&Math.abs(G-L)<0.01&&Math.abs(R-M)<0.01){if(Math.abs(U+E)<0.1&&Math.abs(G+L)<0.1&&Math.abs(R+M)<0.1&&Math.abs(X+N+q-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let A=(X+1)/2,V=(N+1)/2,_=(q+1)/2,v=(U+E)/4,C=(G+L)/4,T=(R+M)/4;if(A>V&&A>_)if(A<0.01)$=0,Z=0.707106781,W=0.707106781;else $=Math.sqrt(A),Z=v/$,W=C/$;else if(V>_)if(V<0.01)$=0.707106781,Z=0,W=0.707106781;else Z=Math.sqrt(V),$=v/Z,W=T/Z;else if(_<0.01)$=0.707106781,Z=0.707106781,W=0;else W=Math.sqrt(_),$=C/W,Z=T/W;return this.set($,Z,W,Q),this}let D=Math.sqrt((M-R)*(M-R)+(G-L)*(G-L)+(E-U)*(E-U));if(Math.abs(D)<0.001)D=1;return this.x=(M-R)/D,this.y=(G-L)/D,this.z=(E-U)/D,this.w=Math.acos((X+N+q-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=gJ(this.x,J.x,Q.x),this.y=gJ(this.y,J.y,Q.y),this.z=gJ(this.z,J.z,Q.z),this.w=gJ(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=gJ(this.x,J,Q),this.y=gJ(this.y,J,Q),this.z=gJ(this.z,J,Q),this.w=gJ(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(gJ($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class c7 extends N8{constructor(J=1,Q=1,$={}){super();$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},$),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=$.depth,this.scissor=new Z0(0,0,J,Q),this.scissorTest=!1,this.viewport=new Z0(0,0,J,Q);let Z={width:J,height:Q,depth:$.depth},W=new M0(Z);this.textures=[];let K=$.count;for(let Y=0;Y<K;Y++)this.textures[Y]=W.clone(),this.textures[Y].isRenderTargetTexture=!0,this.textures[Y].renderTarget=this;this._setTextureOptions($),this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples,this.multiview=$.multiview}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let $=0;$<this.textures.length;$++)this.textures[$].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(J!==null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let Z=0,W=this.textures.length;Z<W;Z++)this.textures[Z].image.width=J,this.textures[Z].image.height=Q,this.textures[Z].image.depth=$,this.textures[Z].isArrayTexture=this.textures[Z].image.depth>1;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,$=J.textures.length;Q<$;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let Z=Object.assign({},J.textures[Q].image);this.textures[Q].source=new B9(Z)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,J.depthTexture!==null)this.depthTexture=J.depthTexture.clone();return this.samples=J.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $8 extends c7{constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class q6 extends M0{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class n7 extends M0{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class B8{constructor(J=new f(1/0,1/0,1/0),Q=new f(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(v0.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(v0.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=v0.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let W=$.getAttribute("position");if(Q===!0&&W!==void 0&&J.isInstancedMesh!==!0)for(let K=0,Y=W.count;K<Y;K++){if(J.isMesh===!0)J.getVertexPosition(K,v0);else v0.fromBufferAttribute(W,K);v0.applyMatrix4(J.matrixWorld),this.expandByPoint(v0)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();T9.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();T9.copy($.boundingBox)}T9.applyMatrix4(J.matrixWorld),this.union(T9)}}let Z=J.children;for(let W=0,K=Z.length;W<K;W++)this.expandByObject(Z[W],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,v0),v0.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(U9),S9.subVectors(this.max,U9),v8.subVectors(J.a,U9),f8.subVectors(J.b,U9),b8.subVectors(J.c,U9),Z8.subVectors(f8,v8),W8.subVectors(b8,f8),R8.subVectors(v8,b8);let Q=[0,-Z8.z,Z8.y,0,-W8.z,W8.y,0,-R8.z,R8.y,Z8.z,0,-Z8.x,W8.z,0,-W8.x,R8.z,0,-R8.x,-Z8.y,Z8.x,0,-W8.y,W8.x,0,-R8.y,R8.x,0];if(!h6(Q,v8,f8,b8,S9))return!1;if(Q=[1,0,0,0,1,0,0,0,1],!h6(Q,v8,f8,b8,S9))return!1;return j9.crossVectors(Z8,W8),Q=[j9.x,j9.y,j9.z],h6(Q,v8,f8,b8,S9)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,v0).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(v0).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return s0[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),s0[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),s0[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),s0[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),s0[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),s0[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),s0[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),s0[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(s0),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var s0=[new f,new f,new f,new f,new f,new f,new f,new f],v0=new f,T9=new B8,v8=new f,f8=new f,b8=new f,Z8=new f,W8=new f,R8=new f,U9=new f,S9=new f,j9=new f,F8=new f;function h6(J,Q,$,Z,W){for(let K=0,Y=J.length-3;K<=Y;K+=3){F8.fromArray(J,K);let H=W.x*Math.abs(F8.x)+W.y*Math.abs(F8.y)+W.z*Math.abs(F8.z),X=Q.dot(F8),U=$.dot(F8),G=Z.dot(F8);if(Math.max(-Math.max(X,U,G),Math.min(X,U,G))>H)return!1}return!0}var oZ=new B8,G9=new f,x6=new f;class Q9{constructor(J=new f,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else oZ.setFromPoints(J).getCenter($);let Z=0;for(let W=0,K=J.length;W<K;W++)Z=Math.max(Z,$.distanceToSquared(J[W]));return this.radius=Math.sqrt(Z),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;G9.subVectors(J,this.center);let Q=G9.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),Z=($-this.radius)*0.5;this.center.addScaledVector(G9,Z/$),this.radius+=Z}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else x6.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(G9.copy(J.center).add(x6)),this.expandByPoint(G9.copy(J.center).sub(x6));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var i0=new f,g6=new f,y9=new f,K8=new f,p6=new f,v9=new f,m6=new f;class D6{constructor(J=new f,Q=new f(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,i0)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=i0.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return i0.copy(this.origin).addScaledVector(this.direction,Q),i0.distanceToSquared(J)}distanceSqToSegment(J,Q,$,Z){g6.copy(J).add(Q).multiplyScalar(0.5),y9.copy(Q).sub(J).normalize(),K8.copy(this.origin).sub(g6);let W=J.distanceTo(Q)*0.5,K=-this.direction.dot(y9),Y=K8.dot(this.direction),H=-K8.dot(y9),X=K8.lengthSq(),U=Math.abs(1-K*K),G,E,N,R;if(U>0)if(G=K*H-Y,E=K*Y-H,R=W*U,G>=0)if(E>=-R)if(E<=R){let L=1/U;G*=L,E*=L,N=G*(G+K*E+2*Y)+E*(K*G+E+2*H)+X}else E=W,G=Math.max(0,-(K*E+Y)),N=-G*G+E*(E+2*H)+X;else E=-W,G=Math.max(0,-(K*E+Y)),N=-G*G+E*(E+2*H)+X;else if(E<=-R)G=Math.max(0,-(-K*W+Y)),E=G>0?-W:Math.min(Math.max(-W,-H),W),N=-G*G+E*(E+2*H)+X;else if(E<=R)G=0,E=Math.min(Math.max(-W,-H),W),N=E*(E+2*H)+X;else G=Math.max(0,-(K*W+Y)),E=G>0?W:Math.min(Math.max(-W,-H),W),N=-G*G+E*(E+2*H)+X;else E=K>0?-W:W,G=Math.max(0,-(K*E+Y)),N=-G*G+E*(E+2*H)+X;if($)$.copy(this.origin).addScaledVector(this.direction,G);if(Z)Z.copy(g6).addScaledVector(y9,E);return N}intersectSphere(J,Q){i0.subVectors(J.center,this.origin);let $=i0.dot(this.direction),Z=i0.dot(i0)-$*$,W=J.radius*J.radius;if(Z>W)return null;let K=Math.sqrt(W-Z),Y=$-K,H=$+K;if(H<0)return null;if(Y<0)return this.at(H,Q);return this.at(Y,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,Z,W,K,Y,H,X=1/this.direction.x,U=1/this.direction.y,G=1/this.direction.z,E=this.origin;if(X>=0)$=(J.min.x-E.x)*X,Z=(J.max.x-E.x)*X;else $=(J.max.x-E.x)*X,Z=(J.min.x-E.x)*X;if(U>=0)W=(J.min.y-E.y)*U,K=(J.max.y-E.y)*U;else W=(J.max.y-E.y)*U,K=(J.min.y-E.y)*U;if($>K||W>Z)return null;if(W>$||isNaN($))$=W;if(K<Z||isNaN(Z))Z=K;if(G>=0)Y=(J.min.z-E.z)*G,H=(J.max.z-E.z)*G;else Y=(J.max.z-E.z)*G,H=(J.min.z-E.z)*G;if($>H||Y>Z)return null;if(Y>$||$!==$)$=Y;if(H<Z||Z!==Z)Z=H;if(Z<0)return null;return this.at($>=0?$:Z,Q)}intersectsBox(J){return this.intersectBox(J,i0)!==null}intersectTriangle(J,Q,$,Z,W){p6.subVectors(Q,J),v9.subVectors($,J),m6.crossVectors(p6,v9);let K=this.direction.dot(m6),Y;if(K>0){if(Z)return null;Y=1}else if(K<0)Y=-1,K=-K;else return null;K8.subVectors(this.origin,J);let H=Y*this.direction.dot(v9.crossVectors(K8,v9));if(H<0)return null;let X=Y*this.direction.dot(p6.cross(K8));if(X<0)return null;if(H+X>K)return null;let U=-Y*K8.dot(m6);if(U<0)return null;return this.at(U/K,W)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class H0{constructor(J,Q,$,Z,W,K,Y,H,X,U,G,E,N,R,L,M){if(H0.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,W,K,Y,H,X,U,G,E,N,R,L,M)}set(J,Q,$,Z,W,K,Y,H,X,U,G,E,N,R,L,M){let q=this.elements;return q[0]=J,q[4]=Q,q[8]=$,q[12]=Z,q[1]=W,q[5]=K,q[9]=Y,q[13]=H,q[2]=X,q[6]=U,q[10]=G,q[14]=E,q[3]=N,q[7]=R,q[11]=L,q[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new H0().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){let Q=this.elements,$=J.elements,Z=1/h8.setFromMatrixColumn(J,0).length(),W=1/h8.setFromMatrixColumn(J,1).length(),K=1/h8.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*Z,Q[1]=$[1]*Z,Q[2]=$[2]*Z,Q[3]=0,Q[4]=$[4]*W,Q[5]=$[5]*W,Q[6]=$[6]*W,Q[7]=0,Q[8]=$[8]*K,Q[9]=$[9]*K,Q[10]=$[10]*K,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,Z=J.y,W=J.z,K=Math.cos($),Y=Math.sin($),H=Math.cos(Z),X=Math.sin(Z),U=Math.cos(W),G=Math.sin(W);if(J.order==="XYZ"){let E=K*U,N=K*G,R=Y*U,L=Y*G;Q[0]=H*U,Q[4]=-H*G,Q[8]=X,Q[1]=N+R*X,Q[5]=E-L*X,Q[9]=-Y*H,Q[2]=L-E*X,Q[6]=R+N*X,Q[10]=K*H}else if(J.order==="YXZ"){let E=H*U,N=H*G,R=X*U,L=X*G;Q[0]=E+L*Y,Q[4]=R*Y-N,Q[8]=K*X,Q[1]=K*G,Q[5]=K*U,Q[9]=-Y,Q[2]=N*Y-R,Q[6]=L+E*Y,Q[10]=K*H}else if(J.order==="ZXY"){let E=H*U,N=H*G,R=X*U,L=X*G;Q[0]=E-L*Y,Q[4]=-K*G,Q[8]=R+N*Y,Q[1]=N+R*Y,Q[5]=K*U,Q[9]=L-E*Y,Q[2]=-K*X,Q[6]=Y,Q[10]=K*H}else if(J.order==="ZYX"){let E=K*U,N=K*G,R=Y*U,L=Y*G;Q[0]=H*U,Q[4]=R*X-N,Q[8]=E*X+L,Q[1]=H*G,Q[5]=L*X+E,Q[9]=N*X-R,Q[2]=-X,Q[6]=Y*H,Q[10]=K*H}else if(J.order==="YZX"){let E=K*H,N=K*X,R=Y*H,L=Y*X;Q[0]=H*U,Q[4]=L-E*G,Q[8]=R*G+N,Q[1]=G,Q[5]=K*U,Q[9]=-Y*U,Q[2]=-X*U,Q[6]=N*G+R,Q[10]=E-L*G}else if(J.order==="XZY"){let E=K*H,N=K*X,R=Y*H,L=Y*X;Q[0]=H*U,Q[4]=-G,Q[8]=X*U,Q[1]=E*G+L,Q[5]=K*U,Q[9]=N*G-R,Q[2]=R*G-N,Q[6]=Y*U,Q[10]=L*G+E}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(aZ,J,rZ)}lookAt(J,Q,$){let Z=this.elements;if(_0.subVectors(J,Q),_0.lengthSq()===0)_0.z=1;if(_0.normalize(),H8.crossVectors($,_0),H8.lengthSq()===0){if(Math.abs($.z)===1)_0.x+=0.0001;else _0.z+=0.0001;_0.normalize(),H8.crossVectors($,_0)}return H8.normalize(),f9.crossVectors(_0,H8),Z[0]=H8.x,Z[4]=f9.x,Z[8]=_0.x,Z[1]=H8.y,Z[5]=f9.y,Z[9]=_0.y,Z[2]=H8.z,Z[6]=f9.z,Z[10]=_0.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,W=this.elements,K=$[0],Y=$[4],H=$[8],X=$[12],U=$[1],G=$[5],E=$[9],N=$[13],R=$[2],L=$[6],M=$[10],q=$[14],D=$[3],A=$[7],V=$[11],_=$[15],v=Z[0],C=Z[4],T=Z[8],m=Z[12],z=Z[1],k=Z[5],P=Z[9],d=Z[13],c=Z[2],p=Z[6],o=Z[10],l=Z[14],r=Z[3],x=Z[7],KJ=Z[11],GJ=Z[15];return W[0]=K*v+Y*z+H*c+X*r,W[4]=K*C+Y*k+H*p+X*x,W[8]=K*T+Y*P+H*o+X*KJ,W[12]=K*m+Y*d+H*l+X*GJ,W[1]=U*v+G*z+E*c+N*r,W[5]=U*C+G*k+E*p+N*x,W[9]=U*T+G*P+E*o+N*KJ,W[13]=U*m+G*d+E*l+N*GJ,W[2]=R*v+L*z+M*c+q*r,W[6]=R*C+L*k+M*p+q*x,W[10]=R*T+L*P+M*o+q*KJ,W[14]=R*m+L*d+M*l+q*GJ,W[3]=D*v+A*z+V*c+_*r,W[7]=D*C+A*k+V*p+_*x,W[11]=D*T+A*P+V*o+_*KJ,W[15]=D*m+A*d+V*l+_*GJ,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],Z=J[8],W=J[12],K=J[1],Y=J[5],H=J[9],X=J[13],U=J[2],G=J[6],E=J[10],N=J[14],R=J[3],L=J[7],M=J[11],q=J[15];return R*(+W*H*G-Z*X*G-W*Y*E+$*X*E+Z*Y*N-$*H*N)+L*(+Q*H*N-Q*X*E+W*K*E-Z*K*N+Z*X*U-W*H*U)+M*(+Q*X*G-Q*Y*N-W*K*G+$*K*N+W*Y*U-$*X*U)+q*(-Z*Y*U-Q*H*G+Q*Y*E+Z*K*G-$*K*E+$*H*U)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let Z=this.elements;if(J.isVector3)Z[12]=J.x,Z[13]=J.y,Z[14]=J.z;else Z[12]=J,Z[13]=Q,Z[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],W=J[3],K=J[4],Y=J[5],H=J[6],X=J[7],U=J[8],G=J[9],E=J[10],N=J[11],R=J[12],L=J[13],M=J[14],q=J[15],D=G*M*X-L*E*X+L*H*N-Y*M*N-G*H*q+Y*E*q,A=R*E*X-U*M*X-R*H*N+K*M*N+U*H*q-K*E*q,V=U*L*X-R*G*X+R*Y*N-K*L*N-U*Y*q+K*G*q,_=R*G*H-U*L*H-R*Y*E+K*L*E+U*Y*M-K*G*M,v=Q*D+$*A+Z*V+W*_;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/v;return J[0]=D*C,J[1]=(L*E*W-G*M*W-L*Z*N+$*M*N+G*Z*q-$*E*q)*C,J[2]=(Y*M*W-L*H*W+L*Z*X-$*M*X-Y*Z*q+$*H*q)*C,J[3]=(G*H*W-Y*E*W-G*Z*X+$*E*X+Y*Z*N-$*H*N)*C,J[4]=A*C,J[5]=(U*M*W-R*E*W+R*Z*N-Q*M*N-U*Z*q+Q*E*q)*C,J[6]=(R*H*W-K*M*W-R*Z*X+Q*M*X+K*Z*q-Q*H*q)*C,J[7]=(K*E*W-U*H*W+U*Z*X-Q*E*X-K*Z*N+Q*H*N)*C,J[8]=V*C,J[9]=(R*G*W-U*L*W-R*$*N+Q*L*N+U*$*q-Q*G*q)*C,J[10]=(K*L*W-R*Y*W+R*$*X-Q*L*X-K*$*q+Q*Y*q)*C,J[11]=(U*Y*W-K*G*W-U*$*X+Q*G*X+K*$*N-Q*Y*N)*C,J[12]=_*C,J[13]=(U*L*Z-R*G*Z+R*$*E-Q*L*E-U*$*M+Q*G*M)*C,J[14]=(R*Y*Z-K*L*Z-R*$*H+Q*L*H+K*$*M-Q*Y*M)*C,J[15]=(K*G*Z-U*Y*Z+U*$*H-Q*G*H-K*$*E+Q*Y*E)*C,this}scale(J){let Q=this.elements,$=J.x,Z=J.y,W=J.z;return Q[0]*=$,Q[4]*=Z,Q[8]*=W,Q[1]*=$,Q[5]*=Z,Q[9]*=W,Q[2]*=$,Q[6]*=Z,Q[10]*=W,Q[3]*=$,Q[7]*=Z,Q[11]*=W,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],Z=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,Z))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),W=1-$,K=J.x,Y=J.y,H=J.z,X=W*K,U=W*Y;return this.set(X*K+$,X*Y-Z*H,X*H+Z*Y,0,X*Y+Z*H,U*Y+$,U*H-Z*K,0,X*H-Z*Y,U*H+Z*K,W*H*H+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,Z,W,K){return this.set(1,$,W,0,J,1,K,0,Q,Z,1,0,0,0,0,1),this}compose(J,Q,$){let Z=this.elements,W=Q._x,K=Q._y,Y=Q._z,H=Q._w,X=W+W,U=K+K,G=Y+Y,E=W*X,N=W*U,R=W*G,L=K*U,M=K*G,q=Y*G,D=H*X,A=H*U,V=H*G,_=$.x,v=$.y,C=$.z;return Z[0]=(1-(L+q))*_,Z[1]=(N+V)*_,Z[2]=(R-A)*_,Z[3]=0,Z[4]=(N-V)*v,Z[5]=(1-(E+q))*v,Z[6]=(M+D)*v,Z[7]=0,Z[8]=(R+A)*C,Z[9]=(M-D)*C,Z[10]=(1-(E+L))*C,Z[11]=0,Z[12]=J.x,Z[13]=J.y,Z[14]=J.z,Z[15]=1,this}decompose(J,Q,$){let Z=this.elements,W=h8.set(Z[0],Z[1],Z[2]).length(),K=h8.set(Z[4],Z[5],Z[6]).length(),Y=h8.set(Z[8],Z[9],Z[10]).length();if(this.determinant()<0)W=-W;J.x=Z[12],J.y=Z[13],J.z=Z[14],f0.copy(this);let X=1/W,U=1/K,G=1/Y;return f0.elements[0]*=X,f0.elements[1]*=X,f0.elements[2]*=X,f0.elements[4]*=U,f0.elements[5]*=U,f0.elements[6]*=U,f0.elements[8]*=G,f0.elements[9]*=G,f0.elements[10]*=G,Q.setFromRotationMatrix(f0),$.x=W,$.y=K,$.z=Y,this}makePerspective(J,Q,$,Z,W,K,Y=2000,H=!1){let X=this.elements,U=2*W/(Q-J),G=2*W/($-Z),E=(Q+J)/(Q-J),N=($+Z)/($-Z),R,L;if(H)R=W/(K-W),L=K*W/(K-W);else if(Y===2000)R=-(K+W)/(K-W),L=-2*K*W/(K-W);else if(Y===2001)R=-K/(K-W),L=-K*W/(K-W);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+Y);return X[0]=U,X[4]=0,X[8]=E,X[12]=0,X[1]=0,X[5]=G,X[9]=N,X[13]=0,X[2]=0,X[6]=0,X[10]=R,X[14]=L,X[3]=0,X[7]=0,X[11]=-1,X[15]=0,this}makeOrthographic(J,Q,$,Z,W,K,Y=2000,H=!1){let X=this.elements,U=2/(Q-J),G=2/($-Z),E=-(Q+J)/(Q-J),N=-($+Z)/($-Z),R,L;if(H)R=1/(K-W),L=K/(K-W);else if(Y===2000)R=-2/(K-W),L=-(K+W)/(K-W);else if(Y===2001)R=-1/(K-W),L=-W/(K-W);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+Y);return X[0]=U,X[4]=0,X[8]=0,X[12]=E,X[1]=0,X[5]=G,X[9]=0,X[13]=N,X[2]=0,X[6]=0,X[10]=R,X[14]=L,X[3]=0,X[7]=0,X[11]=0,X[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<16;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var h8=new f,f0=new H0,aZ=new f(0,0,0),rZ=new f(1,1,1),H8=new f,f9=new f,_0=new f,yQ=new H0,vQ=new q8;class m0{constructor(J=0,Q=0,$=0,Z=m0.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=Z}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,Z=this._order){return this._x=J,this._y=Q,this._z=$,this._order=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let Z=J.elements,W=Z[0],K=Z[4],Y=Z[8],H=Z[1],X=Z[5],U=Z[9],G=Z[2],E=Z[6],N=Z[10];switch(Q){case"XYZ":if(this._y=Math.asin(gJ(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-U,N),this._z=Math.atan2(-K,W);else this._x=Math.atan2(E,X),this._z=0;break;case"YXZ":if(this._x=Math.asin(-gJ(U,-1,1)),Math.abs(U)<0.9999999)this._y=Math.atan2(Y,N),this._z=Math.atan2(H,X);else this._y=Math.atan2(-G,W),this._z=0;break;case"ZXY":if(this._x=Math.asin(gJ(E,-1,1)),Math.abs(E)<0.9999999)this._y=Math.atan2(-G,N),this._z=Math.atan2(-K,X);else this._y=0,this._z=Math.atan2(H,W);break;case"ZYX":if(this._y=Math.asin(-gJ(G,-1,1)),Math.abs(G)<0.9999999)this._x=Math.atan2(E,N),this._z=Math.atan2(H,W);else this._x=0,this._z=Math.atan2(-K,X);break;case"YZX":if(this._z=Math.asin(gJ(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(-U,X),this._y=Math.atan2(-G,W);else this._x=0,this._y=Math.atan2(Y,N);break;case"XZY":if(this._z=Math.asin(-gJ(K,-1,1)),Math.abs(K)<0.9999999)this._x=Math.atan2(E,X),this._y=Math.atan2(Y,W);else this._x=Math.atan2(-U,N),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return yQ.makeRotationFromQuaternion(J),this.setFromRotationMatrix(yQ,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return vQ.setFromEuler(this),this.setFromQuaternion(vQ,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}m0.DEFAULT_ORDER="XYZ";class O6{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var tZ=0,fQ=new f,x8=new q8,o0=new H0,b9=new f,E9=new f,eZ=new f,JW=new q8,bQ=new f(1,0,0),hQ=new f(0,1,0),xQ=new f(0,0,1),gQ={type:"added"},QW={type:"removed"},g8={type:"childadded",child:null},d6={type:"childremoved",child:null};class k0 extends N8{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:tZ++}),this.uuid=z9(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=k0.DEFAULT_UP.clone();let J=new f,Q=new m0,$=new q8,Z=new f(1,1,1);function W(){$.setFromEuler(Q,!1)}function K(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(W),$._onChange(K),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:Z},modelViewMatrix:{value:new H0},normalMatrix:{value:new vJ}}),this.matrix=new H0,this.matrixWorld=new H0,this.matrixAutoUpdate=k0.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=k0.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new O6,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return x8.setFromAxisAngle(J,Q),this.quaternion.multiply(x8),this}rotateOnWorldAxis(J,Q){return x8.setFromAxisAngle(J,Q),this.quaternion.premultiply(x8),this}rotateX(J){return this.rotateOnAxis(bQ,J)}rotateY(J){return this.rotateOnAxis(hQ,J)}rotateZ(J){return this.rotateOnAxis(xQ,J)}translateOnAxis(J,Q){return fQ.copy(J).applyQuaternion(this.quaternion),this.position.add(fQ.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(bQ,J)}translateY(J){return this.translateOnAxis(hQ,J)}translateZ(J){return this.translateOnAxis(xQ,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(o0.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)b9.copy(J);else b9.set(J,Q,$);let Z=this.parent;if(this.updateWorldMatrix(!0,!1),E9.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)o0.lookAt(E9,b9,this.up);else o0.lookAt(b9,E9,this.up);if(this.quaternion.setFromRotationMatrix(o0),Z)o0.extractRotation(Z.matrixWorld),x8.setFromRotationMatrix(o0),this.quaternion.premultiply(x8.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(gQ),g8.child=J,this.dispatchEvent(g8),g8.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(QW),d6.child=J,this.dispatchEvent(d6),d6.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),o0.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),o0.multiply(J.parent.matrixWorld);return J.applyMatrix4(o0),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(gQ),g8.child=J,this.dispatchEvent(g8),g8.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,Z=this.children.length;$<Z;$++){let K=this.children[$].getObjectByProperty(J,Q);if(K!==void 0)return K}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let Z=this.children;for(let W=0,K=Z.length;W<K;W++)Z[W].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(E9,J,eZ),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(E9,JW,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}traverse(J){J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q){let $=this.parent;if(J===!0&&$!==null)$.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(Q===!0){let Z=this.children;for(let W=0,K=Z.length;W<K;W++)Z[W].updateWorldMatrix(!1,!0)}}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let Z={};if(Z.uuid=this.uuid,Z.type=this.type,this.name!=="")Z.name=this.name;if(this.castShadow===!0)Z.castShadow=!0;if(this.receiveShadow===!0)Z.receiveShadow=!0;if(this.visible===!1)Z.visible=!1;if(this.frustumCulled===!1)Z.frustumCulled=!1;if(this.renderOrder!==0)Z.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)Z.userData=this.userData;if(Z.layers=this.layers.mask,Z.matrix=this.matrix.toArray(),Z.up=this.up.toArray(),this.matrixAutoUpdate===!1)Z.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(Z.type="InstancedMesh",Z.count=this.count,Z.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)Z.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(Z.type="BatchedMesh",Z.perObjectFrustumCulled=this.perObjectFrustumCulled,Z.sortObjects=this.sortObjects,Z.drawRanges=this._drawRanges,Z.reservedRanges=this._reservedRanges,Z.geometryInfo=this._geometryInfo.map((Y)=>({...Y,boundingBox:Y.boundingBox?Y.boundingBox.toJSON():void 0,boundingSphere:Y.boundingSphere?Y.boundingSphere.toJSON():void 0})),Z.instanceInfo=this._instanceInfo.map((Y)=>({...Y})),Z.availableInstanceIds=this._availableInstanceIds.slice(),Z.availableGeometryIds=this._availableGeometryIds.slice(),Z.nextIndexStart=this._nextIndexStart,Z.nextVertexStart=this._nextVertexStart,Z.geometryCount=this._geometryCount,Z.maxInstanceCount=this._maxInstanceCount,Z.maxVertexCount=this._maxVertexCount,Z.maxIndexCount=this._maxIndexCount,Z.geometryInitialized=this._geometryInitialized,Z.matricesTexture=this._matricesTexture.toJSON(J),Z.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)Z.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)Z.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)Z.boundingBox=this.boundingBox.toJSON()}function W(Y,H){if(Y[H.uuid]===void 0)Y[H.uuid]=H.toJSON(J);return H.uuid}if(this.isScene){if(this.background){if(this.background.isColor)Z.background=this.background.toJSON();else if(this.background.isTexture)Z.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)Z.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){Z.geometry=W(J.geometries,this.geometry);let Y=this.geometry.parameters;if(Y!==void 0&&Y.shapes!==void 0){let H=Y.shapes;if(Array.isArray(H))for(let X=0,U=H.length;X<U;X++){let G=H[X];W(J.shapes,G)}else W(J.shapes,H)}}if(this.isSkinnedMesh){if(Z.bindMode=this.bindMode,Z.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)W(J.skeletons,this.skeleton),Z.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let Y=[];for(let H=0,X=this.material.length;H<X;H++)Y.push(W(J.materials,this.material[H]));Z.material=Y}else Z.material=W(J.materials,this.material);if(this.children.length>0){Z.children=[];for(let Y=0;Y<this.children.length;Y++)Z.children.push(this.children[Y].toJSON(J).object)}if(this.animations.length>0){Z.animations=[];for(let Y=0;Y<this.animations.length;Y++){let H=this.animations[Y];Z.animations.push(W(J.animations,H))}}if(Q){let Y=K(J.geometries),H=K(J.materials),X=K(J.textures),U=K(J.images),G=K(J.shapes),E=K(J.skeletons),N=K(J.animations),R=K(J.nodes);if(Y.length>0)$.geometries=Y;if(H.length>0)$.materials=H;if(X.length>0)$.textures=X;if(U.length>0)$.images=U;if(G.length>0)$.shapes=G;if(E.length>0)$.skeletons=E;if(N.length>0)$.animations=N;if(R.length>0)$.nodes=R}return $.object=Z,$;function K(Y){let H=[];for(let X in Y){let U=Y[X];delete U.metadata,H.push(U)}return H}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let Z=J.children[$];this.add(Z.clone())}return this}}k0.DEFAULT_UP=new f(0,1,0);k0.DEFAULT_MATRIX_AUTO_UPDATE=!0;k0.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var b0=new f,a0=new f,l6=new f,r0=new f,p8=new f,m8=new f,pQ=new f,u6=new f,c6=new f,n6=new f,s6=new Z0,i6=new Z0,o6=new Z0;class j0{constructor(J=new f,Q=new f,$=new f){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,Z){Z.subVectors($,Q),b0.subVectors(J,Q),Z.cross(b0);let W=Z.lengthSq();if(W>0)return Z.multiplyScalar(1/Math.sqrt(W));return Z.set(0,0,0)}static getBarycoord(J,Q,$,Z,W){b0.subVectors(Z,Q),a0.subVectors($,Q),l6.subVectors(J,Q);let K=b0.dot(b0),Y=b0.dot(a0),H=b0.dot(l6),X=a0.dot(a0),U=a0.dot(l6),G=K*X-Y*Y;if(G===0)return W.set(0,0,0),null;let E=1/G,N=(X*H-Y*U)*E,R=(K*U-Y*H)*E;return W.set(1-N-R,R,N)}static containsPoint(J,Q,$,Z){if(this.getBarycoord(J,Q,$,Z,r0)===null)return!1;return r0.x>=0&&r0.y>=0&&r0.x+r0.y<=1}static getInterpolation(J,Q,$,Z,W,K,Y,H){if(this.getBarycoord(J,Q,$,Z,r0)===null){if(H.x=0,H.y=0,"z"in H)H.z=0;if("w"in H)H.w=0;return null}return H.setScalar(0),H.addScaledVector(W,r0.x),H.addScaledVector(K,r0.y),H.addScaledVector(Y,r0.z),H}static getInterpolatedAttribute(J,Q,$,Z,W,K){return s6.setScalar(0),i6.setScalar(0),o6.setScalar(0),s6.fromBufferAttribute(J,Q),i6.fromBufferAttribute(J,$),o6.fromBufferAttribute(J,Z),K.setScalar(0),K.addScaledVector(s6,W.x),K.addScaledVector(i6,W.y),K.addScaledVector(o6,W.z),K}static isFrontFacing(J,Q,$,Z){return b0.subVectors($,Q),a0.subVectors(J,Q),b0.cross(a0).dot(Z)<0?!0:!1}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,Z){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[Z]),this}setFromAttributeAndIndices(J,Q,$,Z){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,Z),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return b0.subVectors(this.c,this.b),a0.subVectors(this.a,this.b),b0.cross(a0).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return j0.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return j0.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,Z,W){return j0.getInterpolation(J,this.a,this.b,this.c,Q,$,Z,W)}containsPoint(J){return j0.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return j0.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,Z=this.b,W=this.c,K,Y;p8.subVectors(Z,$),m8.subVectors(W,$),u6.subVectors(J,$);let H=p8.dot(u6),X=m8.dot(u6);if(H<=0&&X<=0)return Q.copy($);c6.subVectors(J,Z);let U=p8.dot(c6),G=m8.dot(c6);if(U>=0&&G<=U)return Q.copy(Z);let E=H*G-U*X;if(E<=0&&H>=0&&U<=0)return K=H/(H-U),Q.copy($).addScaledVector(p8,K);n6.subVectors(J,W);let N=p8.dot(n6),R=m8.dot(n6);if(R>=0&&N<=R)return Q.copy(W);let L=N*X-H*R;if(L<=0&&X>=0&&R<=0)return Y=X/(X-R),Q.copy($).addScaledVector(m8,Y);let M=U*R-N*G;if(M<=0&&G-U>=0&&N-R>=0)return pQ.subVectors(W,Z),Y=(G-U)/(G-U+(N-R)),Q.copy(Z).addScaledVector(pQ,Y);let q=1/(M+L+E);return K=L*q,Y=E*q,Q.copy($).addScaledVector(p8,K).addScaledVector(m8,Y)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}var e$={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Y8={h:0,s:0,l:0},h9={h:0,s:0,l:0};function a6(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class lJ{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let Z=J;if(Z&&Z.isColor)this.copy(Z);else if(typeof Z==="number")this.setHex(Z);else if(typeof Z==="string")this.setStyle(Z)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,pJ.colorSpaceToWorking(this,Q),this}setRGB(J,Q,$,Z=pJ.workingColorSpace){return this.r=J,this.g=Q,this.b=$,pJ.colorSpaceToWorking(this,Z),this}setHSL(J,Q,$,Z=pJ.workingColorSpace){if(J=cZ(J,1),Q=gJ(Q,0,1),$=gJ($,0,1),Q===0)this.r=this.g=this.b=$;else{let W=$<=0.5?$*(1+Q):$+Q-$*Q,K=2*$-W;this.r=a6(K,W,J+0.3333333333333333),this.g=a6(K,W,J),this.b=a6(K,W,J-0.3333333333333333)}return pJ.colorSpaceToWorking(this,Z),this}setStyle(J,Q="srgb"){function $(W){if(W===void 0)return;if(parseFloat(W)<1)console.warn("THREE.Color: Alpha component of "+J+" will be ignored.")}let Z;if(Z=/^(\w+)\(([^\)]*)\)/.exec(J)){let W,K=Z[1],Y=Z[2];switch(K){case"rgb":case"rgba":if(W=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Y))return $(W[4]),this.setRGB(Math.min(255,parseInt(W[1],10))/255,Math.min(255,parseInt(W[2],10))/255,Math.min(255,parseInt(W[3],10))/255,Q);if(W=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Y))return $(W[4]),this.setRGB(Math.min(100,parseInt(W[1],10))/100,Math.min(100,parseInt(W[2],10))/100,Math.min(100,parseInt(W[3],10))/100,Q);break;case"hsl":case"hsla":if(W=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Y))return $(W[4]),this.setHSL(parseFloat(W[1])/360,parseFloat(W[2])/100,parseFloat(W[3])/100,Q);break;default:console.warn("THREE.Color: Unknown color model "+J)}}else if(Z=/^\#([A-Fa-f\d]+)$/.exec(J)){let W=Z[1],K=W.length;if(K===3)return this.setRGB(parseInt(W.charAt(0),16)/15,parseInt(W.charAt(1),16)/15,parseInt(W.charAt(2),16)/15,Q);else if(K===6)return this.setHex(parseInt(W,16),Q);else console.warn("THREE.Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=e$[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else console.warn("THREE.Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=e0(J.r),this.g=e0(J.g),this.b=e0(J.b),this}copyLinearToSRGB(J){return this.r=n8(J.r),this.g=n8(J.g),this.b=n8(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return pJ.workingToColorSpace(O0.copy(this),J),Math.round(gJ(O0.r*255,0,255))*65536+Math.round(gJ(O0.g*255,0,255))*256+Math.round(gJ(O0.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=pJ.workingColorSpace){pJ.workingToColorSpace(O0.copy(this),Q);let{r:$,g:Z,b:W}=O0,K=Math.max($,Z,W),Y=Math.min($,Z,W),H,X,U=(Y+K)/2;if(Y===K)H=0,X=0;else{let G=K-Y;switch(X=U<=0.5?G/(K+Y):G/(2-K-Y),K){case $:H=(Z-W)/G+(Z<W?6:0);break;case Z:H=(W-$)/G+2;break;case W:H=($-Z)/G+4;break}H/=6}return J.h=H,J.s=X,J.l=U,J}getRGB(J,Q=pJ.workingColorSpace){return pJ.workingToColorSpace(O0.copy(this),Q),J.r=O0.r,J.g=O0.g,J.b=O0.b,J}getStyle(J="srgb"){pJ.workingToColorSpace(O0.copy(this),J);let{r:Q,g:$,b:Z}=O0;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${Z.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(Z*255)})`}offsetHSL(J,Q,$){return this.getHSL(Y8),this.setHSL(Y8.h+J,Y8.s+Q,Y8.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){this.getHSL(Y8),J.getHSL(h9);let $=j6(Y8.h,h9.h,Q),Z=j6(Y8.s,h9.s,Q),W=j6(Y8.l,h9.l,Q);return this.setHSL($,Z,W),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,Z=this.b,W=J.elements;return this.r=W[0]*Q+W[3]*$+W[6]*Z,this.g=W[1]*Q+W[4]*$+W[7]*Z,this.b=W[2]*Q+W[5]*$+W[8]*Z,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var O0=new lJ;lJ.NAMES=e$;var $W=0;class I8 extends N8{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:$W++}),this.uuid=z9(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new lJ(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){console.warn(`THREE.Material: parameter '${Q}' has value of undefined.`);continue}let Z=this[Q];if(Z===void 0){console.warn(`THREE.Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(Z&&Z.isColor)Z.set($);else if(Z&&Z.isVector3&&($&&$.isVector3))Z.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,this.name!=="")$.name=this.name;if(this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)$.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)$.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)$.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.shadowSide!==null)$.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)$.blending=this.blending;if(this.side!==0)$.side=this.side;if(this.vertexColors===!0)$.vertexColors=!0;if(this.opacity<1)$.opacity=this.opacity;if(this.transparent===!0)$.transparent=!0;if(this.blendSrc!==204)$.blendSrc=this.blendSrc;if(this.blendDst!==205)$.blendDst=this.blendDst;if(this.blendEquation!==100)$.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)$.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)$.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)$.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)$.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)$.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)$.depthFunc=this.depthFunc;if(this.depthTest===!1)$.depthTest=this.depthTest;if(this.depthWrite===!1)$.depthWrite=this.depthWrite;if(this.colorWrite===!1)$.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)$.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)$.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)$.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)$.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)$.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)$.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)$.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)$.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)$.rotation=this.rotation;if(this.polygonOffset===!0)$.polygonOffset=!0;if(this.polygonOffsetFactor!==0)$.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)$.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)$.linewidth=this.linewidth;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.dithering===!0)$.dithering=!0;if(this.alphaTest>0)$.alphaTest=this.alphaTest;if(this.alphaHash===!0)$.alphaHash=!0;if(this.alphaToCoverage===!0)$.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)$.premultipliedAlpha=!0;if(this.forceSinglePass===!0)$.forceSinglePass=!0;if(this.wireframe===!0)$.wireframe=!0;if(this.wireframeLinewidth>1)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)$.flatShading=!0;if(this.visible===!1)$.visible=!1;if(this.toneMapped===!1)$.toneMapped=!1;if(this.fog===!1)$.fog=!1;if(Object.keys(this.userData).length>0)$.userData=this.userData;function Z(W){let K=[];for(let Y in W){let H=W[Y];delete H.metadata,K.push(H)}return K}if(Q){let W=Z(J.textures),K=Z(J.images);if(W.length>0)$.textures=W;if(K.length>0)$.images=K}return $}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let Z=Q.length;$=Array(Z);for(let W=0;W!==Z;++W)$[W]=Q[W].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}class R6 extends I8{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new lJ(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new m0,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var Y0=new f,x9=new cJ,ZW=0;class C0{constructor(J,Q,$=!1){if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ZW++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let Z=0,W=this.itemSize;Z<W;Z++)this.array[J+Z]=Q.array[$+Z];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)x9.fromBufferAttribute(this,Q),x9.applyMatrix3(J),this.setXY(Q,x9.x,x9.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)Y0.fromBufferAttribute(this,Q),Y0.applyMatrix3(J),this.setXYZ(Q,Y0.x,Y0.y,Y0.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)Y0.fromBufferAttribute(this,Q),Y0.applyMatrix4(J),this.setXYZ(Q,Y0.x,Y0.y,Y0.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)Y0.fromBufferAttribute(this,Q),Y0.applyNormalMatrix(J),this.setXYZ(Q,Y0.x,Y0.y,Y0.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)Y0.fromBufferAttribute(this,Q),Y0.transformDirection(J),this.setXYZ(Q,Y0.x,Y0.y,Y0.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=X9($,this.array);return $}setComponent(J,Q,$){if(this.normalized)$=V0($,this.array);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=X9(Q,this.array);return Q}setX(J,Q){if(this.normalized)Q=V0(Q,this.array);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=X9(Q,this.array);return Q}setY(J,Q){if(this.normalized)Q=V0(Q,this.array);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=X9(Q,this.array);return Q}setZ(J,Q){if(this.normalized)Q=V0(Q,this.array);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=X9(Q,this.array);return Q}setW(J,Q){if(this.normalized)Q=V0(Q,this.array);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=V0(Q,this.array),$=V0($,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,Z){if(J*=this.itemSize,this.normalized)Q=V0(Q,this.array),$=V0($,this.array),Z=V0(Z,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this}setXYZW(J,Q,$,Z,W){if(J*=this.itemSize,this.normalized)Q=V0(Q,this.array),$=V0($,this.array),Z=V0(Z,this.array),W=V0(W,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this.array[J+3]=W,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")J.name=this.name;if(this.usage!==35044)J.usage=this.usage;return J}}class F6 extends C0{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class M6 extends C0{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class J8 extends C0{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var WW=0,S0=new H0,r6=new k0,d8=new f,w0=new B8,N9=new B8,N0=new f;class c0 extends N8{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:WW++}),this.uuid=z9(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((l7(J))?M6:F6)(J,1);else this.index=J;return this}setIndirect(J){return this.indirect=J,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let W=new vJ().getNormalMatrix(J);$.applyNormalMatrix(W),$.needsUpdate=!0}let Z=this.attributes.tangent;if(Z!==void 0)Z.transformDirection(J),Z.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(J){return S0.makeRotationFromQuaternion(J),this.applyMatrix4(S0),this}rotateX(J){return S0.makeRotationX(J),this.applyMatrix4(S0),this}rotateY(J){return S0.makeRotationY(J),this.applyMatrix4(S0),this}rotateZ(J){return S0.makeRotationZ(J),this.applyMatrix4(S0),this}translate(J,Q,$){return S0.makeTranslation(J,Q,$),this.applyMatrix4(S0),this}scale(J,Q,$){return S0.makeScale(J,Q,$),this.applyMatrix4(S0),this}lookAt(J){return r6.lookAt(J),r6.updateMatrix(),this.applyMatrix4(r6.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(d8).negate(),this.translate(d8.x,d8.y,d8.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let Z=0,W=J.length;Z<W;Z++){let K=J[Z];$.push(K.x,K.y,K.z||0)}this.setAttribute("position",new J8($,3))}else{let $=Math.min(J.length,Q.count);for(let Z=0;Z<$;Z++){let W=J[Z];Q.setXYZ(Z,W.x,W.y,W.z||0)}if(J.length>Q.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new B8;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new f(-1/0,-1/0,-1/0),new f(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,Z=Q.length;$<Z;$++){let W=Q[$];if(w0.setFromBufferAttribute(W),this.morphTargetsRelative)N0.addVectors(this.boundingBox.min,w0.min),this.boundingBox.expandByPoint(N0),N0.addVectors(this.boundingBox.max,w0.max),this.boundingBox.expandByPoint(N0);else this.boundingBox.expandByPoint(w0.min),this.boundingBox.expandByPoint(w0.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Q9;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new f,1/0);return}if(J){let $=this.boundingSphere.center;if(w0.setFromBufferAttribute(J),Q)for(let W=0,K=Q.length;W<K;W++){let Y=Q[W];if(N9.setFromBufferAttribute(Y),this.morphTargetsRelative)N0.addVectors(w0.min,N9.min),w0.expandByPoint(N0),N0.addVectors(w0.max,N9.max),w0.expandByPoint(N0);else w0.expandByPoint(N9.min),w0.expandByPoint(N9.max)}w0.getCenter($);let Z=0;for(let W=0,K=J.count;W<K;W++)N0.fromBufferAttribute(J,W),Z=Math.max(Z,$.distanceToSquared(N0));if(Q)for(let W=0,K=Q.length;W<K;W++){let Y=Q[W],H=this.morphTargetsRelative;for(let X=0,U=Y.count;X<U;X++){if(N0.fromBufferAttribute(Y,X),H)d8.fromBufferAttribute(J,X),N0.add(d8);Z=Math.max(Z,$.distanceToSquared(N0))}}if(this.boundingSphere.radius=Math.sqrt(Z),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:Z,uv:W}=Q;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new C0(new Float32Array(4*$.count),4));let K=this.getAttribute("tangent"),Y=[],H=[];for(let T=0;T<$.count;T++)Y[T]=new f,H[T]=new f;let X=new f,U=new f,G=new f,E=new cJ,N=new cJ,R=new cJ,L=new f,M=new f;function q(T,m,z){X.fromBufferAttribute($,T),U.fromBufferAttribute($,m),G.fromBufferAttribute($,z),E.fromBufferAttribute(W,T),N.fromBufferAttribute(W,m),R.fromBufferAttribute(W,z),U.sub(X),G.sub(X),N.sub(E),R.sub(E);let k=1/(N.x*R.y-R.x*N.y);if(!isFinite(k))return;L.copy(U).multiplyScalar(R.y).addScaledVector(G,-N.y).multiplyScalar(k),M.copy(G).multiplyScalar(N.x).addScaledVector(U,-R.x).multiplyScalar(k),Y[T].add(L),Y[m].add(L),Y[z].add(L),H[T].add(M),H[m].add(M),H[z].add(M)}let D=this.groups;if(D.length===0)D=[{start:0,count:J.count}];for(let T=0,m=D.length;T<m;++T){let z=D[T],k=z.start,P=z.count;for(let d=k,c=k+P;d<c;d+=3)q(J.getX(d+0),J.getX(d+1),J.getX(d+2))}let A=new f,V=new f,_=new f,v=new f;function C(T){_.fromBufferAttribute(Z,T),v.copy(_);let m=Y[T];A.copy(m),A.sub(_.multiplyScalar(_.dot(m))).normalize(),V.crossVectors(v,m);let k=V.dot(H[T])<0?-1:1;K.setXYZW(T,A.x,A.y,A.z,k)}for(let T=0,m=D.length;T<m;++T){let z=D[T],k=z.start,P=z.count;for(let d=k,c=k+P;d<c;d+=3)C(J.getX(d+0)),C(J.getX(d+1)),C(J.getX(d+2))}}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0)$=new C0(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let E=0,N=$.count;E<N;E++)$.setXYZ(E,0,0,0);let Z=new f,W=new f,K=new f,Y=new f,H=new f,X=new f,U=new f,G=new f;if(J)for(let E=0,N=J.count;E<N;E+=3){let R=J.getX(E+0),L=J.getX(E+1),M=J.getX(E+2);Z.fromBufferAttribute(Q,R),W.fromBufferAttribute(Q,L),K.fromBufferAttribute(Q,M),U.subVectors(K,W),G.subVectors(Z,W),U.cross(G),Y.fromBufferAttribute($,R),H.fromBufferAttribute($,L),X.fromBufferAttribute($,M),Y.add(U),H.add(U),X.add(U),$.setXYZ(R,Y.x,Y.y,Y.z),$.setXYZ(L,H.x,H.y,H.z),$.setXYZ(M,X.x,X.y,X.z)}else for(let E=0,N=Q.count;E<N;E+=3)Z.fromBufferAttribute(Q,E+0),W.fromBufferAttribute(Q,E+1),K.fromBufferAttribute(Q,E+2),U.subVectors(K,W),G.subVectors(Z,W),U.cross(G),$.setXYZ(E+0,U.x,U.y,U.z),$.setXYZ(E+1,U.x,U.y,U.z),$.setXYZ(E+2,U.x,U.y,U.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)N0.fromBufferAttribute(J,Q),N0.normalize(),J.setXYZ(Q,N0.x,N0.y,N0.z)}toNonIndexed(){function J(Y,H){let{array:X,itemSize:U,normalized:G}=Y,E=new X.constructor(H.length*U),N=0,R=0;for(let L=0,M=H.length;L<M;L++){if(Y.isInterleavedBufferAttribute)N=H[L]*Y.data.stride+Y.offset;else N=H[L]*U;for(let q=0;q<U;q++)E[R++]=X[N++]}return new C0(E,U,G)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new c0,$=this.index.array,Z=this.attributes;for(let Y in Z){let H=Z[Y],X=J(H,$);Q.setAttribute(Y,X)}let W=this.morphAttributes;for(let Y in W){let H=[],X=W[Y];for(let U=0,G=X.length;U<G;U++){let E=X[U],N=J(E,$);H.push(N)}Q.morphAttributes[Y]=H}Q.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;for(let Y=0,H=K.length;Y<H;Y++){let X=K[Y];Q.addGroup(X.start,X.count,X.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.type,this.name!=="")J.name=this.name;if(Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0){let H=this.parameters;for(let X in H)if(H[X]!==void 0)J[X]=H[X];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let H in $){let X=$[H];J.data.attributes[H]=X.toJSON(J.data)}let Z={},W=!1;for(let H in this.morphAttributes){let X=this.morphAttributes[H],U=[];for(let G=0,E=X.length;G<E;G++){let N=X[G];U.push(N.toJSON(J.data))}if(U.length>0)Z[H]=U,W=!0}if(W)J.data.morphAttributes=Z,J.data.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;if(K.length>0)J.data.groups=JSON.parse(JSON.stringify(K));let Y=this.boundingSphere;if(Y!==null)J.data.boundingSphere=Y.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone());let Z=J.attributes;for(let X in Z){let U=Z[X];this.setAttribute(X,U.clone(Q))}let W=J.morphAttributes;for(let X in W){let U=[],G=W[X];for(let E=0,N=G.length;E<N;E++)U.push(G[E].clone(Q));this.morphAttributes[X]=U}this.morphTargetsRelative=J.morphTargetsRelative;let K=J.groups;for(let X=0,U=K.length;X<U;X++){let G=K[X];this.addGroup(G.start,G.count,G.materialIndex)}let Y=J.boundingBox;if(Y!==null)this.boundingBox=Y.clone();let H=J.boundingSphere;if(H!==null)this.boundingSphere=H.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var mQ=new H0,M8=new D6,g9=new Q9,dQ=new f,p9=new f,m9=new f,d9=new f,t6=new f,l9=new f,lQ=new f,u9=new f;class h0 extends k0{constructor(J=new c0,Q=new R6){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let Z=Q[$[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let W=0,K=Z.length;W<K;W++){let Y=Z[W].name||String(W);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Y]=W}}}}getVertexPosition(J,Q){let $=this.geometry,Z=$.attributes.position,W=$.morphAttributes.position,K=$.morphTargetsRelative;Q.fromBufferAttribute(Z,J);let Y=this.morphTargetInfluences;if(W&&Y){l9.set(0,0,0);for(let H=0,X=W.length;H<X;H++){let U=Y[H],G=W[H];if(U===0)continue;if(t6.fromBufferAttribute(G,J),K)l9.addScaledVector(t6,U);else l9.addScaledVector(t6.sub(Q),U)}Q.add(l9)}return Q}raycast(J,Q){let $=this.geometry,Z=this.material,W=this.matrixWorld;if(Z===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(g9.copy($.boundingSphere),g9.applyMatrix4(W),M8.copy(J.ray).recast(J.near),g9.containsPoint(M8.origin)===!1){if(M8.intersectSphere(g9,dQ)===null)return;if(M8.origin.distanceToSquared(dQ)>(J.far-J.near)**2)return}if(mQ.copy(W).invert(),M8.copy(J.ray).applyMatrix4(mQ),$.boundingBox!==null){if(M8.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,M8)}_computeIntersections(J,Q,$){let Z,W=this.geometry,K=this.material,Y=W.index,H=W.attributes.position,X=W.attributes.uv,U=W.attributes.uv1,G=W.attributes.normal,E=W.groups,N=W.drawRange;if(Y!==null)if(Array.isArray(K))for(let R=0,L=E.length;R<L;R++){let M=E[R],q=K[M.materialIndex],D=Math.max(M.start,N.start),A=Math.min(Y.count,Math.min(M.start+M.count,N.start+N.count));for(let V=D,_=A;V<_;V+=3){let v=Y.getX(V),C=Y.getX(V+1),T=Y.getX(V+2);if(Z=c9(this,q,J,$,X,U,G,v,C,T),Z)Z.faceIndex=Math.floor(V/3),Z.face.materialIndex=M.materialIndex,Q.push(Z)}}else{let R=Math.max(0,N.start),L=Math.min(Y.count,N.start+N.count);for(let M=R,q=L;M<q;M+=3){let D=Y.getX(M),A=Y.getX(M+1),V=Y.getX(M+2);if(Z=c9(this,K,J,$,X,U,G,D,A,V),Z)Z.faceIndex=Math.floor(M/3),Q.push(Z)}}else if(H!==void 0)if(Array.isArray(K))for(let R=0,L=E.length;R<L;R++){let M=E[R],q=K[M.materialIndex],D=Math.max(M.start,N.start),A=Math.min(H.count,Math.min(M.start+M.count,N.start+N.count));for(let V=D,_=A;V<_;V+=3){let v=V,C=V+1,T=V+2;if(Z=c9(this,q,J,$,X,U,G,v,C,T),Z)Z.faceIndex=Math.floor(V/3),Z.face.materialIndex=M.materialIndex,Q.push(Z)}}else{let R=Math.max(0,N.start),L=Math.min(H.count,N.start+N.count);for(let M=R,q=L;M<q;M+=3){let D=M,A=M+1,V=M+2;if(Z=c9(this,K,J,$,X,U,G,D,A,V),Z)Z.faceIndex=Math.floor(M/3),Q.push(Z)}}}}function KW(J,Q,$,Z,W,K,Y,H){let X;if(Q.side===1)X=Z.intersectTriangle(Y,K,W,!0,H);else X=Z.intersectTriangle(W,K,Y,Q.side===0,H);if(X===null)return null;u9.copy(H),u9.applyMatrix4(J.matrixWorld);let U=$.ray.origin.distanceTo(u9);if(U<$.near||U>$.far)return null;return{distance:U,point:u9.clone(),object:J}}function c9(J,Q,$,Z,W,K,Y,H,X,U){J.getVertexPosition(H,p9),J.getVertexPosition(X,m9),J.getVertexPosition(U,d9);let G=KW(J,Q,$,Z,p9,m9,d9,lQ);if(G){let E=new f;if(j0.getBarycoord(lQ,p9,m9,d9,E),W)G.uv=j0.getInterpolatedAttribute(W,H,X,U,E,new cJ);if(K)G.uv1=j0.getInterpolatedAttribute(K,H,X,U,E,new cJ);if(Y){if(G.normal=j0.getInterpolatedAttribute(Y,H,X,U,E,new f),G.normal.dot(Z.direction)>0)G.normal.multiplyScalar(-1)}let N={a:H,b:X,c:U,normal:new f,materialIndex:0};j0.getNormal(p9,m9,d9,N.normal),G.face=N,G.barycoord=E}return G}class $9 extends c0{constructor(J=1,Q=1,$=1,Z=1,W=1,K=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:Z,heightSegments:W,depthSegments:K};let Y=this;Z=Math.floor(Z),W=Math.floor(W),K=Math.floor(K);let H=[],X=[],U=[],G=[],E=0,N=0;R("z","y","x",-1,-1,$,Q,J,K,W,0),R("z","y","x",1,-1,$,Q,-J,K,W,1),R("x","z","y",1,1,J,$,Q,Z,K,2),R("x","z","y",1,-1,J,$,-Q,Z,K,3),R("x","y","z",1,-1,J,Q,$,Z,W,4),R("x","y","z",-1,-1,J,Q,-$,Z,W,5),this.setIndex(H),this.setAttribute("position",new J8(X,3)),this.setAttribute("normal",new J8(U,3)),this.setAttribute("uv",new J8(G,2));function R(L,M,q,D,A,V,_,v,C,T,m){let z=V/C,k=_/T,P=V/2,d=_/2,c=v/2,p=C+1,o=T+1,l=0,r=0,x=new f;for(let KJ=0;KJ<o;KJ++){let GJ=KJ*k-d;for(let PJ=0;PJ<p;PJ++){let xJ=PJ*z-P;x[L]=xJ*D,x[M]=GJ*A,x[q]=c,X.push(x.x,x.y,x.z),x[L]=0,x[M]=0,x[q]=v>0?1:-1,U.push(x.x,x.y,x.z),G.push(PJ/C),G.push(1-KJ/T),l+=1}}for(let KJ=0;KJ<T;KJ++)for(let GJ=0;GJ<C;GJ++){let PJ=E+GJ+p*KJ,xJ=E+GJ+p*(KJ+1),W0=E+(GJ+1)+p*(KJ+1),mJ=E+(GJ+1)+p*KJ;H.push(PJ,xJ,mJ),H.push(xJ,W0,mJ),r+=6}Y.addGroup(N,r,m),N+=r,E+=l}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new $9(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}function _8(J){let Q={};for(let $ in J){Q[$]={};for(let Z in J[$]){let W=J[$][Z];if(W&&(W.isColor||W.isMatrix3||W.isMatrix4||W.isVector2||W.isVector3||W.isVector4||W.isTexture||W.isQuaternion))if(W.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][Z]=null;else Q[$][Z]=W.clone();else if(Array.isArray(W))Q[$][Z]=W.slice();else Q[$][Z]=W}}return Q}function R0(J){let Q={};for(let $=0;$<J.length;$++){let Z=_8(J[$]);for(let W in Z)Q[W]=Z[W]}return Q}function HW(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function s7(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return pJ.workingColorSpace}var JZ={clone:_8,merge:R0},YW=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,XW=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class x0 extends I8{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=YW,this.fragmentShader=XW,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=_8(J.uniforms),this.uniformsGroups=HW(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let Z in this.uniforms){let K=this.uniforms[Z].value;if(K&&K.isTexture)Q.uniforms[Z]={type:"t",value:K.toJSON(J).uuid};else if(K&&K.isColor)Q.uniforms[Z]={type:"c",value:K.getHex()};else if(K&&K.isVector2)Q.uniforms[Z]={type:"v2",value:K.toArray()};else if(K&&K.isVector3)Q.uniforms[Z]={type:"v3",value:K.toArray()};else if(K&&K.isVector4)Q.uniforms[Z]={type:"v4",value:K.toArray()};else if(K&&K.isMatrix3)Q.uniforms[Z]={type:"m3",value:K.toArray()};else if(K&&K.isMatrix4)Q.uniforms[Z]={type:"m4",value:K.toArray()};else Q.uniforms[Z]={value:K}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let Z in this.extensions)if(this.extensions[Z]===!0)$[Z]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}}class k6 extends k0{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new H0,this.projectionMatrix=new H0,this.projectionMatrixInverse=new H0,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){super.updateMatrixWorld(J),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(J,Q){super.updateWorldMatrix(J,Q),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var X8=new f,uQ=new cJ,cQ=new cJ;class z0 extends k6{constructor(J=50,Q=1,$=0.1,Z=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=Z,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=a9*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(S6*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return a9*2*Math.atan(Math.tan(S6*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){X8.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(X8.x,X8.y).multiplyScalar(-J/X8.z),X8.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(X8.x,X8.y).multiplyScalar(-J/X8.z)}getViewSize(J,Q){return this.getViewBounds(J,uQ,cQ),Q.subVectors(cQ,uQ)}setViewOffset(J,Q,$,Z,W,K){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=W,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(S6*0.5*this.fov)/this.zoom,$=2*Q,Z=this.aspect*$,W=-0.5*Z,K=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:H,fullHeight:X}=K;W+=K.offsetX*Z/H,Q-=K.offsetY*$/X,Z*=K.width/H,$*=K.height/X}let Y=this.filmOffset;if(Y!==0)W+=J*Y/this.getFilmWidth();this.projectionMatrix.makePerspective(W,W+Z,Q,Q-$,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}var l8=-90,u8=1;class i7 extends k0{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let Z=new z0(l8,u8,J,Q);Z.layers=this.layers,this.add(Z);let W=new z0(l8,u8,J,Q);W.layers=this.layers,this.add(W);let K=new z0(l8,u8,J,Q);K.layers=this.layers,this.add(K);let Y=new z0(l8,u8,J,Q);Y.layers=this.layers,this.add(Y);let H=new z0(l8,u8,J,Q);H.layers=this.layers,this.add(H);let X=new z0(l8,u8,J,Q);X.layers=this.layers,this.add(X)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,Z,W,K,Y,H]=Q;for(let X of Q)this.remove(X);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),Z.up.set(0,1,0),Z.lookAt(-1,0,0),W.up.set(0,0,-1),W.lookAt(0,1,0),K.up.set(0,0,1),K.lookAt(0,-1,0),Y.up.set(0,1,0),Y.lookAt(0,0,1),H.up.set(0,1,0),H.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),Z.up.set(0,-1,0),Z.lookAt(1,0,0),W.up.set(0,0,1),W.lookAt(0,1,0),K.up.set(0,0,-1),K.lookAt(0,-1,0),Y.up.set(0,-1,0),Y.lookAt(0,0,1),H.up.set(0,-1,0),H.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let X of Q)this.add(X),X.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:Z}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[W,K,Y,H,X,U]=this.children,G=J.getRenderTarget(),E=J.getActiveCubeFace(),N=J.getActiveMipmapLevel(),R=J.xr.enabled;J.xr.enabled=!1;let L=$.texture.generateMipmaps;$.texture.generateMipmaps=!1,J.setRenderTarget($,0,Z),J.render(Q,W),J.setRenderTarget($,1,Z),J.render(Q,K),J.setRenderTarget($,2,Z),J.render(Q,Y),J.setRenderTarget($,3,Z),J.render(Q,H),J.setRenderTarget($,4,Z),J.render(Q,X),$.texture.generateMipmaps=L,J.setRenderTarget($,5,Z),J.render(Q,U),J.setRenderTarget(G,E,N),J.xr.enabled=R,$.texture.needsPMREMUpdate=!0}}class L6 extends M0{constructor(J=[],Q=301,$,Z,W,K,Y,H,X,U){super(J,Q,$,Z,W,K,Y,H,X,U);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class o7 extends $8{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},Z=[$,$,$,$,$,$];this.texture=new L6(Z),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},Z=new $9(5,5,5),W=new x0({name:"CubemapFromEquirect",uniforms:_8($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:1,blending:0});W.uniforms.tEquirect.value=Q;let K=new h0(Z,W),Y=Q.minFilter;if(Q.minFilter===1008)Q.minFilter=1006;return new i7(1,10,this).update(J,K),Q.minFilter=Y,K.geometry.dispose(),K.material.dispose(),this}clear(J,Q=!0,$=!0,Z=!0){let W=J.getRenderTarget();for(let K=0;K<6;K++)J.setRenderTarget(this,K),J.clear(Q,$,Z);J.setRenderTarget(W)}}class c8 extends k0{constructor(){super();this.isGroup=!0,this.type="Group"}}var UW={type:"move"};class I9{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new c8,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new c8,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new f,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new f;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new c8,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new f,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new f;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let Z=null,W=null,K=null,Y=this._targetRay,H=this._grip,X=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(X&&J.hand){K=!0;for(let L of J.hand.values()){let M=Q.getJointPose(L,$),q=this._getHandJoint(X,L);if(M!==null)q.matrix.fromArray(M.transform.matrix),q.matrix.decompose(q.position,q.rotation,q.scale),q.matrixWorldNeedsUpdate=!0,q.jointRadius=M.radius;q.visible=M!==null}let U=X.joints["index-finger-tip"],G=X.joints["thumb-tip"],E=U.position.distanceTo(G.position),N=0.02,R=0.005;if(X.inputState.pinching&&E>N+R)X.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!X.inputState.pinching&&E<=N-R)X.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(H!==null&&J.gripSpace){if(W=Q.getPose(J.gripSpace,$),W!==null){if(H.matrix.fromArray(W.transform.matrix),H.matrix.decompose(H.position,H.rotation,H.scale),H.matrixWorldNeedsUpdate=!0,W.linearVelocity)H.hasLinearVelocity=!0,H.linearVelocity.copy(W.linearVelocity);else H.hasLinearVelocity=!1;if(W.angularVelocity)H.hasAngularVelocity=!0,H.angularVelocity.copy(W.angularVelocity);else H.hasAngularVelocity=!1}}if(Y!==null){if(Z=Q.getPose(J.targetRaySpace,$),Z===null&&W!==null)Z=W;if(Z!==null){if(Y.matrix.fromArray(Z.transform.matrix),Y.matrix.decompose(Y.position,Y.rotation,Y.scale),Y.matrixWorldNeedsUpdate=!0,Z.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy(Z.linearVelocity);else Y.hasLinearVelocity=!1;if(Z.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy(Z.angularVelocity);else Y.hasAngularVelocity=!1;this.dispatchEvent(UW)}}}if(Y!==null)Y.visible=Z!==null;if(H!==null)H.visible=W!==null;if(X!==null)X.visible=K!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new c8;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}class a7 extends k0{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new m0,this.environmentIntensity=1,this.environmentRotation=new m0,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){if(super.copy(J,Q),J.background!==null)this.background=J.background.clone();if(J.environment!==null)this.environment=J.environment.clone();if(J.fog!==null)this.fog=J.fog.clone();if(this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),J.overrideMaterial!==null)this.overrideMaterial=J.overrideMaterial.clone();return this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)Q.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)Q.object.backgroundIntensity=this.backgroundIntensity;if(Q.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)Q.object.environmentIntensity=this.environmentIntensity;return Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var e6=new f,GW=new f,EW=new vJ;class t0{constructor(J=new f(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,Z){return this.normal.set(J,Q,$),this.constant=Z,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let Z=e6.subVectors($,Q).cross(GW.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(Z,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q){let $=J.delta(e6),Z=this.normal.dot($);if(Z===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let W=-(J.start.dot(this.normal)+this.constant)/Z;if(W<0||W>1)return null;return Q.copy(J.start).addScaledVector($,W)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||EW.getNormalMatrix(J),Z=this.coplanarPoint(e6).applyMatrix4(J),W=this.normal.applyMatrix3($).normalize();return this.constant=-Z.dot(W),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}}var k8=new Q9,NW=new cJ(0.5,0.5),n9=new f;class V6{constructor(J=new t0,Q=new t0,$=new t0,Z=new t0,W=new t0,K=new t0){this.planes=[J,Q,$,Z,W,K]}set(J,Q,$,Z,W,K){let Y=this.planes;return Y[0].copy(J),Y[1].copy(Q),Y[2].copy($),Y[3].copy(Z),Y[4].copy(W),Y[5].copy(K),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000,$=!1){let Z=this.planes,W=J.elements,K=W[0],Y=W[1],H=W[2],X=W[3],U=W[4],G=W[5],E=W[6],N=W[7],R=W[8],L=W[9],M=W[10],q=W[11],D=W[12],A=W[13],V=W[14],_=W[15];if(Z[0].setComponents(X-K,N-U,q-R,_-D).normalize(),Z[1].setComponents(X+K,N+U,q+R,_+D).normalize(),Z[2].setComponents(X+Y,N+G,q+L,_+A).normalize(),Z[3].setComponents(X-Y,N-G,q-L,_-A).normalize(),$)Z[4].setComponents(H,E,M,V).normalize(),Z[5].setComponents(X-H,N-E,q-M,_-V).normalize();else if(Z[4].setComponents(X-H,N-E,q-M,_-V).normalize(),Q===2000)Z[5].setComponents(X+H,N+E,q+M,_+V).normalize();else if(Q===2001)Z[5].setComponents(H,E,M,V).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();k8.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();k8.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(k8)}intersectsSprite(J){k8.center.set(0,0,0);let Q=NW.distanceTo(J.center);return k8.radius=0.7071067811865476+Q,k8.applyMatrix4(J.matrixWorld),this.intersectsSphere(k8)}intersectsSphere(J){let Q=this.planes,$=J.center,Z=-J.radius;for(let W=0;W<6;W++)if(Q[W].distanceToPoint($)<Z)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let Z=Q[$];if(n9.x=Z.normal.x>0?J.max.x:J.min.x,n9.y=Z.normal.y>0?J.max.y:J.min.y,n9.z=Z.normal.z>0?J.max.z:J.min.z,Z.distanceToPoint(n9)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class r7 extends I8{constructor(J){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new lJ(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.size=J.size,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var nQ=new H0,J7=new D6,s9=new Q9,i9=new f;class t7 extends k0{constructor(J=new c0,Q=new r7){super();this.isPoints=!0,this.type="Points",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){return super.copy(J,Q),this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}raycast(J,Q){let $=this.geometry,Z=this.matrixWorld,W=J.params.Points.threshold,K=$.drawRange;if($.boundingSphere===null)$.computeBoundingSphere();if(s9.copy($.boundingSphere),s9.applyMatrix4(Z),s9.radius+=W,J.ray.intersectsSphere(s9)===!1)return;nQ.copy(Z).invert(),J7.copy(J.ray).applyMatrix4(nQ);let Y=W/((this.scale.x+this.scale.y+this.scale.z)/3),H=Y*Y,X=$.index,G=$.attributes.position;if(X!==null){let E=Math.max(0,K.start),N=Math.min(X.count,K.start+K.count);for(let R=E,L=N;R<L;R++){let M=X.getX(R);i9.fromBufferAttribute(G,M),sQ(i9,M,H,Z,J,Q,this)}}else{let E=Math.max(0,K.start),N=Math.min(G.count,K.start+K.count);for(let R=E,L=N;R<L;R++)i9.fromBufferAttribute(G,R),sQ(i9,R,H,Z,J,Q,this)}}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let Z=Q[$[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let W=0,K=Z.length;W<K;W++){let Y=Z[W].name||String(W);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Y]=W}}}}}function sQ(J,Q,$,Z,W,K,Y){let H=J7.distanceSqToPoint(J);if(H<$){let X=new f;J7.closestPointToPoint(J,X),X.applyMatrix4(Z);let U=W.ray.origin.distanceTo(X);if(U<W.near||U>W.far)return;K.push({distance:U,distanceToRay:Math.sqrt(H),point:X,index:Q,face:null,faceIndex:null,barycoord:null,object:Y})}}class z6 extends M0{constructor(J,Q,$=1014,Z,W,K,Y=1003,H=1003,X,U=1026,G=1){if(U!==1026&&U!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let E={width:J,height:Q,depth:G};super(E,Z,W,K,Y,H,U,$,X);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new B9(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);if(this.compareFunction!==null)Q.compareFunction=this.compareFunction;return Q}}class B6 extends M0{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class _9 extends c0{constructor(J=1,Q=1,$=1,Z=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:Z};let W=J/2,K=Q/2,Y=Math.floor($),H=Math.floor(Z),X=Y+1,U=H+1,G=J/Y,E=Q/H,N=[],R=[],L=[],M=[];for(let q=0;q<U;q++){let D=q*E-K;for(let A=0;A<X;A++){let V=A*G-W;R.push(V,-D,0),L.push(0,0,1),M.push(A/Y),M.push(1-q/H)}}for(let q=0;q<H;q++)for(let D=0;D<Y;D++){let A=D+X*q,V=D+X*(q+1),_=D+1+X*(q+1),v=D+1+X*q;N.push(A,V,v),N.push(V,_,v)}this.setIndex(N),this.setAttribute("position",new J8(R,3)),this.setAttribute("normal",new J8(L,3)),this.setAttribute("uv",new J8(M,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new _9(J.width,J.height,J.widthSegments,J.heightSegments)}}class e7 extends I8{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class JQ extends I8{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function o9(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function qW(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}class Z9{constructor(J,Q,$,Z){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=Z!==void 0?Z:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,Z=Q[$],W=Q[$-1];$:{J:{let K;Q:{Z:if(!(J<Z)){for(let Y=$+2;;){if(Z===void 0){if(J<W)break Z;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===Y)break;if(W=Z,Z=Q[++$],J<Z)break J}K=Q.length;break Q}if(!(J>=W)){let Y=Q[1];if(J<Y)$=2,W=Y;for(let H=$-2;;){if(W===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===H)break;if(Z=W,W=Q[--$-1],J>=W)break J}K=$,$=0;break Q}break $}while($<K){let Y=$+K>>>1;if(J<Q[Y])K=Y;else $=Y+1}if(Z=Q[$],W=Q[$-1],W===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,W,Z)}return this.interpolate_($,W,J,Z)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,Z=this.valueSize,W=J*Z;for(let K=0;K!==Z;++K)Q[K]=$[W+K];return Q}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class QQ extends Z9{constructor(J,Q,$,Z){super(J,Q,$,Z);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let Z=this.parameterPositions,W=J-2,K=J+1,Y=Z[W],H=Z[K];if(Y===void 0)switch(this.getSettings_().endingStart){case 2401:W=J,Y=2*Q-$;break;case 2402:W=Z.length-2,Y=Q+Z[W]-Z[W+1];break;default:W=J,Y=$}if(H===void 0)switch(this.getSettings_().endingEnd){case 2401:K=J,H=2*$-Q;break;case 2402:K=1,H=$+Z[1]-Z[0];break;default:K=J-1,H=Q}let X=($-Q)*0.5,U=this.valueSize;this._weightPrev=X/(Q-Y),this._weightNext=X/(H-$),this._offsetPrev=W*U,this._offsetNext=K*U}interpolate_(J,Q,$,Z){let W=this.resultBuffer,K=this.sampleValues,Y=this.valueSize,H=J*Y,X=H-Y,U=this._offsetPrev,G=this._offsetNext,E=this._weightPrev,N=this._weightNext,R=($-Q)/(Z-Q),L=R*R,M=L*R,q=-E*M+2*E*L-E*R,D=(1+E)*M+(-1.5-2*E)*L+(-0.5+E)*R+1,A=(-1-N)*M+(1.5+N)*L+0.5*R,V=N*M-N*L;for(let _=0;_!==Y;++_)W[_]=q*K[U+_]+D*K[X+_]+A*K[H+_]+V*K[G+_];return W}}class $Q extends Z9{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let W=this.resultBuffer,K=this.sampleValues,Y=this.valueSize,H=J*Y,X=H-Y,U=($-Q)/(Z-Q),G=1-U;for(let E=0;E!==Y;++E)W[E]=K[X+E]*G+K[H+E]*U;return W}}class ZQ extends Z9{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J){return this.copySampleValue_(J-1)}}class y0{constructor(J,Q,$,Z){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=o9(Q,this.TimeBufferType),this.values=o9($,this.ValueBufferType),this.setInterpolation(Z||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:o9(J.times,Array),values:o9(J.values,Array)};let Z=J.getInterpolation();if(Z!==J.DefaultInterpolation)$.interpolation=Z}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new ZQ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new $Q(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new QQ(this.times,this.values,this.getValueSize(),J)}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error($);return console.warn("THREE.KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]+=J}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]*=J}return this}trim(J,Q){let $=this.times,Z=$.length,W=0,K=Z-1;while(W!==Z&&$[W]<J)++W;while(K!==-1&&$[K]>Q)--K;if(++K,W!==0||K!==Z){if(W>=K)K=Math.max(K,1),W=K-1;let Y=this.getValueSize();this.times=$.slice(W,K),this.values=this.values.slice(W*Y,K*Y)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,Z=this.values,W=$.length;if(W===0)console.error("THREE.KeyframeTrack: Track is empty.",this),J=!1;let K=null;for(let Y=0;Y!==W;Y++){let H=$[Y];if(typeof H==="number"&&isNaN(H)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,Y,H),J=!1;break}if(K!==null&&K>H){console.error("THREE.KeyframeTrack: Out of order keys.",this,Y,H,K),J=!1;break}K=H}if(Z!==void 0){if(qW(Z))for(let Y=0,H=Z.length;Y!==H;++Y){let X=Z[Y];if(isNaN(X)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,Y,X),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),Z=this.getInterpolation()===2302,W=J.length-1,K=1;for(let Y=1;Y<W;++Y){let H=!1,X=J[Y],U=J[Y+1];if(X!==U&&(Y!==1||X!==J[0]))if(!Z){let G=Y*$,E=G-$,N=G+$;for(let R=0;R!==$;++R){let L=Q[G+R];if(L!==Q[E+R]||L!==Q[N+R]){H=!0;break}}}else H=!0;if(H){if(Y!==K){J[K]=J[Y];let G=Y*$,E=K*$;for(let N=0;N!==$;++N)Q[E+N]=Q[G+N]}++K}}if(W>0){J[K]=J[W];for(let Y=W*$,H=K*$,X=0;X!==$;++X)Q[H+X]=Q[Y+X];++K}if(K!==J.length)this.times=J.slice(0,K),this.values=Q.slice(0,K*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),Z=new this.constructor(this.name,J,Q);return Z.createInterpolant=this.createInterpolant,Z}}y0.prototype.ValueTypeName="";y0.prototype.TimeBufferType=Float32Array;y0.prototype.ValueBufferType=Float32Array;y0.prototype.DefaultInterpolation=2301;class w8 extends y0{constructor(J,Q,$){super(J,Q,$)}}w8.prototype.ValueTypeName="bool";w8.prototype.ValueBufferType=Array;w8.prototype.DefaultInterpolation=2300;w8.prototype.InterpolantFactoryMethodLinear=void 0;w8.prototype.InterpolantFactoryMethodSmooth=void 0;class WQ extends y0{constructor(J,Q,$,Z){super(J,Q,$,Z)}}WQ.prototype.ValueTypeName="color";class KQ extends y0{constructor(J,Q,$,Z){super(J,Q,$,Z)}}KQ.prototype.ValueTypeName="number";class HQ extends Z9{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let W=this.resultBuffer,K=this.sampleValues,Y=this.valueSize,H=($-Q)/(Z-Q),X=J*Y;for(let U=X+Y;X!==U;X+=4)q8.slerpFlat(W,0,K,X-Y,K,X,H);return W}}class I6 extends y0{constructor(J,Q,$,Z){super(J,Q,$,Z)}InterpolantFactoryMethodLinear(J){return new HQ(this.times,this.values,this.getValueSize(),J)}}I6.prototype.ValueTypeName="quaternion";I6.prototype.InterpolantFactoryMethodSmooth=void 0;class C8 extends y0{constructor(J,Q,$){super(J,Q,$)}}C8.prototype.ValueTypeName="string";C8.prototype.ValueBufferType=Array;C8.prototype.DefaultInterpolation=2300;C8.prototype.InterpolantFactoryMethodLinear=void 0;C8.prototype.InterpolantFactoryMethodSmooth=void 0;class YQ extends y0{constructor(J,Q,$,Z){super(J,Q,$,Z)}}YQ.prototype.ValueTypeName="vector";class XQ{constructor(J,Q,$){let Z=this,W=!1,K=0,Y=0,H=void 0,X=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this.abortController=new AbortController,this.itemStart=function(U){if(Y++,W===!1){if(Z.onStart!==void 0)Z.onStart(U,K,Y)}W=!0},this.itemEnd=function(U){if(K++,Z.onProgress!==void 0)Z.onProgress(U,K,Y);if(K===Y){if(W=!1,Z.onLoad!==void 0)Z.onLoad()}},this.itemError=function(U){if(Z.onError!==void 0)Z.onError(U)},this.resolveURL=function(U){if(H)return H(U);return U},this.setURLModifier=function(U){return H=U,this},this.addHandler=function(U,G){return X.push(U,G),this},this.removeHandler=function(U){let G=X.indexOf(U);if(G!==-1)X.splice(G,2);return this},this.getHandler=function(U){for(let G=0,E=X.length;G<E;G+=2){let N=X[G],R=X[G+1];if(N.global)N.lastIndex=0;if(N.test(U))return R}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}var QZ=new XQ;class UQ{constructor(J){this.manager=J!==void 0?J:QZ,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(J,Q){let $=this;return new Promise(function(Z,W){$.load(J,Z,Q,W)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}abort(){return this}}UQ.DEFAULT_MATERIAL_NAME="__DEFAULT";class GQ extends k6{constructor(J=-1,Q=1,$=1,Z=-1,W=0.1,K=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=Z,this.near=W,this.far=K,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,Z,W,K){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=W,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,Z=(this.top+this.bottom)/2,W=$-J,K=$+J,Y=Z+Q,H=Z-Q;if(this.view!==null&&this.view.enabled){let X=(this.right-this.left)/this.view.fullWidth/this.zoom,U=(this.top-this.bottom)/this.view.fullHeight/this.zoom;W+=X*this.view.offsetX,K=W+X*this.view.width,Y-=U*this.view.offsetY,H=Y-U*this.view.height}this.projectionMatrix.makeOrthographic(W,K,Y,H,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class EQ extends z0{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J}}var NQ="\\[\\]\\.:\\/",DW=new RegExp("["+NQ+"]","g"),qQ="[^"+NQ+"]",OW="[^"+NQ.replace("\\.","")+"]",RW=/((?:WC+[\/:])*)/.source.replace("WC",qQ),FW=/(WCOD+)?/.source.replace("WCOD",OW),MW=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qQ),kW=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qQ),LW=new RegExp("^"+RW+FW+MW+kW+"$"),VW=["material","materials","bones","map"];class $Z{constructor(J,Q,$){let Z=$||uJ.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,Z)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,Z=this._bindings[$];if(Z!==void 0)Z.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,W=$.length;Z!==W;++Z)$[Z].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class uJ{constructor(J,Q,$){this.path=Q,this.parsedPath=$||uJ.parseTrackName(Q),this.node=uJ.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new uJ(J,Q,$);else return new uJ.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(DW,"")}static parseTrackName(J){let Q=LW.exec(J);if(Q===null)throw Error("PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},Z=$.nodeName&&$.nodeName.lastIndexOf(".");if(Z!==void 0&&Z!==-1){let W=$.nodeName.substring(Z+1);if(VW.indexOf(W)!==-1)$.nodeName=$.nodeName.substring(0,Z),$.objectName=W}if($.propertyName===null||$.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(W){for(let K=0;K<W.length;K++){let Y=W[K];if(Y.name===Q||Y.uuid===Q)return Y;let H=$(Y.children);if(H)return H}return null},Z=$(J.children);if(Z)return Z}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,W=$.length;Z!==W;++Z)J[Q++]=$[Z]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,W=$.length;Z!==W;++Z)$[Z]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,W=$.length;Z!==W;++Z)$[Z]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,W=$.length;Z!==W;++Z)$[Z]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,Z=Q.propertyName,W=Q.propertyIndex;if(!J)J=uJ.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if($){let X=Q.objectIndex;switch($){case"materials":if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let U=0;U<J.length;U++)if(J[U].name===X){X=U;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(X!==void 0){if(J[X]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[X]}}let K=J[Z];if(K===void 0){let X=Q.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+X+"."+Z+" but it wasn't found.",J);return}let Y=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)Y=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)Y=this.Versioning.MatrixWorldNeedsUpdate;let H=this.BindingType.Direct;if(W!==void 0){if(Z==="morphTargetInfluences"){if(!J.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[W]!==void 0)W=J.morphTargetDictionary[W]}H=this.BindingType.ArrayElement,this.resolvedProperty=K,this.propertyIndex=W}else if(K.fromArray!==void 0&&K.toArray!==void 0)H=this.BindingType.HasFromToArray,this.resolvedProperty=K;else if(Array.isArray(K))H=this.BindingType.EntireArray,this.resolvedProperty=K;else this.propertyName=Z;this.getValue=this.GetterByBindingType[H],this.setValue=this.SetterByBindingTypeAndVersioning[H][Y]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}uJ.Composite=$Z;uJ.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};uJ.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};uJ.prototype.GetterByBindingType=[uJ.prototype._getValue_direct,uJ.prototype._getValue_array,uJ.prototype._getValue_arrayElement,uJ.prototype._getValue_toArray];uJ.prototype.SetterByBindingTypeAndVersioning=[[uJ.prototype._setValue_direct,uJ.prototype._setValue_direct_setNeedsUpdate,uJ.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[uJ.prototype._setValue_array,uJ.prototype._setValue_array_setNeedsUpdate,uJ.prototype._setValue_array_setMatrixWorldNeedsUpdate],[uJ.prototype._setValue_arrayElement,uJ.prototype._setValue_arrayElement_setNeedsUpdate,uJ.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[uJ.prototype._setValue_fromArray,uJ.prototype._setValue_fromArray_setNeedsUpdate,uJ.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rX=new Float32Array(1);function DQ(J,Q,$,Z){let W=zW(Z);switch($){case 1021:return J*Q;case 1028:return J*Q/W.components*W.byteLength;case 1029:return J*Q/W.components*W.byteLength;case 1030:return J*Q*2/W.components*W.byteLength;case 1031:return J*Q*2/W.components*W.byteLength;case 1022:return J*Q*3/W.components*W.byteLength;case 1023:return J*Q*4/W.components*W.byteLength;case 1033:return J*Q*4/W.components*W.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw Error(`Unable to determine texture byte length for ${$} format.`)}function zW(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="180";function wZ(){let J=null,Q=!1,$=null,Z=null;function W(K,Y){$(K,Y),Z=J.requestAnimationFrame(W)}return{start:function(){if(Q===!0)return;if($===null)return;Z=J.requestAnimationFrame(W),Q=!0},stop:function(){J.cancelAnimationFrame(Z),Q=!1},setAnimationLoop:function(K){$=K},setContext:function(K){J=K}}}function BW(J){let Q=new WeakMap;function $(H,X){let{array:U,usage:G}=H,E=U.byteLength,N=J.createBuffer();J.bindBuffer(X,N),J.bufferData(X,U,G),H.onUploadCallback();let R;if(U instanceof Float32Array)R=J.FLOAT;else if(typeof Float16Array<"u"&&U instanceof Float16Array)R=J.HALF_FLOAT;else if(U instanceof Uint16Array)if(H.isFloat16BufferAttribute)R=J.HALF_FLOAT;else R=J.UNSIGNED_SHORT;else if(U instanceof Int16Array)R=J.SHORT;else if(U instanceof Uint32Array)R=J.UNSIGNED_INT;else if(U instanceof Int32Array)R=J.INT;else if(U instanceof Int8Array)R=J.BYTE;else if(U instanceof Uint8Array)R=J.UNSIGNED_BYTE;else if(U instanceof Uint8ClampedArray)R=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+U);return{buffer:N,type:R,bytesPerElement:U.BYTES_PER_ELEMENT,version:H.version,size:E}}function Z(H,X,U){let{array:G,updateRanges:E}=X;if(J.bindBuffer(U,H),E.length===0)J.bufferSubData(U,0,G);else{E.sort((R,L)=>R.start-L.start);let N=0;for(let R=1;R<E.length;R++){let L=E[N],M=E[R];if(M.start<=L.start+L.count+1)L.count=Math.max(L.count,M.start+M.count-L.start);else++N,E[N]=M}E.length=N+1;for(let R=0,L=E.length;R<L;R++){let M=E[R];J.bufferSubData(U,M.start*G.BYTES_PER_ELEMENT,G,M.start,M.count)}X.clearUpdateRanges()}X.onUploadCallback()}function W(H){if(H.isInterleavedBufferAttribute)H=H.data;return Q.get(H)}function K(H){if(H.isInterleavedBufferAttribute)H=H.data;let X=Q.get(H);if(X)J.deleteBuffer(X.buffer),Q.delete(H)}function Y(H,X){if(H.isInterleavedBufferAttribute)H=H.data;if(H.isGLBufferAttribute){let G=Q.get(H);if(!G||G.version<H.version)Q.set(H,{buffer:H.buffer,type:H.type,bytesPerElement:H.elementSize,version:H.version});return}let U=Q.get(H);if(U===void 0)Q.set(H,$(H,X));else if(U.version<H.version){if(U.size!==H.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");Z(U.buffer,H,X),U.version=H.version}}return{get:W,remove:K,update:Y}}var IW=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_W=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,wW=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,CW=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,PW=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,AW=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,TW=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT )
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN )
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,SW=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jW=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,yW=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vW=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fW=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bW=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,hW=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,xW=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,gW=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,pW=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mW=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dW=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lW=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,uW=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cW=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,nW=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,sW=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,iW=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,oW=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,aW=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rW=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tW=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,eW=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,JK="gl_FragColor = linearToOutputTexel( gl_FragColor );",QK=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$K=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,ZK=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,WK=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,KK=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,HK=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,YK=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,XK=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,UK=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,GK=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,EK=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,NK=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qK=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,DK=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,OK=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,RK=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,FK=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,MK=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kK=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,LK=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,VK=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,zK=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,BK=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,IK=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,_K=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wK=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,CK=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,PK=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,AK=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,TK=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,SK=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jK=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,yK=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vK=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fK=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bK=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hK=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xK=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gK=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,pK=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mK=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,dK=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,lK=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uK=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cK=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,nK=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,sK=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,iK=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,oK=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,aK=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rK=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tK=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,eK=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,JH=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,QH=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$H=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ZH=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,WH=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,KH=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;

		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,HH=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,YH=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,XH=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,UH=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,GH=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,EH=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,NH=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,qH=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,DH=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,OH=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,RH=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,FH=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,MH=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,kH=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,LH=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,VH=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,zH=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,BH=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,IH=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_H=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wH=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,CH=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,PH=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,AH=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,TH=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,SH=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,jH=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,yH=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vH=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fH=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,bH=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,hH=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,xH=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gH=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pH=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mH=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,dH=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lH=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,uH=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,cH=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nH=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sH=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,iH=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,oH=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,aH=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rH=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,tH=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,eH=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,JY=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,QY=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,$Y=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,fJ={alphahash_fragment:IW,alphahash_pars_fragment:_W,alphamap_fragment:wW,alphamap_pars_fragment:CW,alphatest_fragment:PW,alphatest_pars_fragment:AW,aomap_fragment:TW,aomap_pars_fragment:SW,batching_pars_vertex:jW,batching_vertex:yW,begin_vertex:vW,beginnormal_vertex:fW,bsdfs:bW,iridescence_fragment:hW,bumpmap_pars_fragment:xW,clipping_planes_fragment:gW,clipping_planes_pars_fragment:pW,clipping_planes_pars_vertex:mW,clipping_planes_vertex:dW,color_fragment:lW,color_pars_fragment:uW,color_pars_vertex:cW,color_vertex:nW,common:sW,cube_uv_reflection_fragment:iW,defaultnormal_vertex:oW,displacementmap_pars_vertex:aW,displacementmap_vertex:rW,emissivemap_fragment:tW,emissivemap_pars_fragment:eW,colorspace_fragment:JK,colorspace_pars_fragment:QK,envmap_fragment:$K,envmap_common_pars_fragment:ZK,envmap_pars_fragment:WK,envmap_pars_vertex:KK,envmap_physical_pars_fragment:RK,envmap_vertex:HK,fog_vertex:YK,fog_pars_vertex:XK,fog_fragment:UK,fog_pars_fragment:GK,gradientmap_pars_fragment:EK,lightmap_pars_fragment:NK,lights_lambert_fragment:qK,lights_lambert_pars_fragment:DK,lights_pars_begin:OK,lights_toon_fragment:FK,lights_toon_pars_fragment:MK,lights_phong_fragment:kK,lights_phong_pars_fragment:LK,lights_physical_fragment:VK,lights_physical_pars_fragment:zK,lights_fragment_begin:BK,lights_fragment_maps:IK,lights_fragment_end:_K,logdepthbuf_fragment:wK,logdepthbuf_pars_fragment:CK,logdepthbuf_pars_vertex:PK,logdepthbuf_vertex:AK,map_fragment:TK,map_pars_fragment:SK,map_particle_fragment:jK,map_particle_pars_fragment:yK,metalnessmap_fragment:vK,metalnessmap_pars_fragment:fK,morphinstance_vertex:bK,morphcolor_vertex:hK,morphnormal_vertex:xK,morphtarget_pars_vertex:gK,morphtarget_vertex:pK,normal_fragment_begin:mK,normal_fragment_maps:dK,normal_pars_fragment:lK,normal_pars_vertex:uK,normal_vertex:cK,normalmap_pars_fragment:nK,clearcoat_normal_fragment_begin:sK,clearcoat_normal_fragment_maps:iK,clearcoat_pars_fragment:oK,iridescence_pars_fragment:aK,opaque_fragment:rK,packing:tK,premultiplied_alpha_fragment:eK,project_vertex:JH,dithering_fragment:QH,dithering_pars_fragment:$H,roughnessmap_fragment:ZH,roughnessmap_pars_fragment:WH,shadowmap_pars_fragment:KH,shadowmap_pars_vertex:HH,shadowmap_vertex:YH,shadowmask_pars_fragment:XH,skinbase_vertex:UH,skinning_pars_vertex:GH,skinning_vertex:EH,skinnormal_vertex:NH,specularmap_fragment:qH,specularmap_pars_fragment:DH,tonemapping_fragment:OH,tonemapping_pars_fragment:RH,transmission_fragment:FH,transmission_pars_fragment:MH,uv_pars_fragment:kH,uv_pars_vertex:LH,uv_vertex:VH,worldpos_vertex:zH,background_vert:BH,background_frag:IH,backgroundCube_vert:_H,backgroundCube_frag:wH,cube_vert:CH,cube_frag:PH,depth_vert:AH,depth_frag:TH,distanceRGBA_vert:SH,distanceRGBA_frag:jH,equirect_vert:yH,equirect_frag:vH,linedashed_vert:fH,linedashed_frag:bH,meshbasic_vert:hH,meshbasic_frag:xH,meshlambert_vert:gH,meshlambert_frag:pH,meshmatcap_vert:mH,meshmatcap_frag:dH,meshnormal_vert:lH,meshnormal_frag:uH,meshphong_vert:cH,meshphong_frag:nH,meshphysical_vert:sH,meshphysical_frag:iH,meshtoon_vert:oH,meshtoon_frag:aH,points_vert:rH,points_frag:tH,shadow_vert:eH,shadow_frag:JY,sprite_vert:QY,sprite_frag:$Y},ZJ={common:{diffuse:{value:new lJ(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vJ},alphaMap:{value:null},alphaMapTransform:{value:new vJ},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vJ}},envmap:{envMap:{value:null},envMapRotation:{value:new vJ},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vJ}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vJ}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vJ},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vJ},normalScale:{value:new cJ(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vJ},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vJ}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vJ}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vJ}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new lJ(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new lJ(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vJ},alphaTest:{value:0},uvTransform:{value:new vJ}},sprite:{diffuse:{value:new lJ(16777215)},opacity:{value:1},center:{value:new cJ(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vJ},alphaMap:{value:null},alphaMapTransform:{value:new vJ},alphaTest:{value:0}}},n0={basic:{uniforms:R0([ZJ.common,ZJ.specularmap,ZJ.envmap,ZJ.aomap,ZJ.lightmap,ZJ.fog]),vertexShader:fJ.meshbasic_vert,fragmentShader:fJ.meshbasic_frag},lambert:{uniforms:R0([ZJ.common,ZJ.specularmap,ZJ.envmap,ZJ.aomap,ZJ.lightmap,ZJ.emissivemap,ZJ.bumpmap,ZJ.normalmap,ZJ.displacementmap,ZJ.fog,ZJ.lights,{emissive:{value:new lJ(0)}}]),vertexShader:fJ.meshlambert_vert,fragmentShader:fJ.meshlambert_frag},phong:{uniforms:R0([ZJ.common,ZJ.specularmap,ZJ.envmap,ZJ.aomap,ZJ.lightmap,ZJ.emissivemap,ZJ.bumpmap,ZJ.normalmap,ZJ.displacementmap,ZJ.fog,ZJ.lights,{emissive:{value:new lJ(0)},specular:{value:new lJ(1118481)},shininess:{value:30}}]),vertexShader:fJ.meshphong_vert,fragmentShader:fJ.meshphong_frag},standard:{uniforms:R0([ZJ.common,ZJ.envmap,ZJ.aomap,ZJ.lightmap,ZJ.emissivemap,ZJ.bumpmap,ZJ.normalmap,ZJ.displacementmap,ZJ.roughnessmap,ZJ.metalnessmap,ZJ.fog,ZJ.lights,{emissive:{value:new lJ(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fJ.meshphysical_vert,fragmentShader:fJ.meshphysical_frag},toon:{uniforms:R0([ZJ.common,ZJ.aomap,ZJ.lightmap,ZJ.emissivemap,ZJ.bumpmap,ZJ.normalmap,ZJ.displacementmap,ZJ.gradientmap,ZJ.fog,ZJ.lights,{emissive:{value:new lJ(0)}}]),vertexShader:fJ.meshtoon_vert,fragmentShader:fJ.meshtoon_frag},matcap:{uniforms:R0([ZJ.common,ZJ.bumpmap,ZJ.normalmap,ZJ.displacementmap,ZJ.fog,{matcap:{value:null}}]),vertexShader:fJ.meshmatcap_vert,fragmentShader:fJ.meshmatcap_frag},points:{uniforms:R0([ZJ.points,ZJ.fog]),vertexShader:fJ.points_vert,fragmentShader:fJ.points_frag},dashed:{uniforms:R0([ZJ.common,ZJ.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fJ.linedashed_vert,fragmentShader:fJ.linedashed_frag},depth:{uniforms:R0([ZJ.common,ZJ.displacementmap]),vertexShader:fJ.depth_vert,fragmentShader:fJ.depth_frag},normal:{uniforms:R0([ZJ.common,ZJ.bumpmap,ZJ.normalmap,ZJ.displacementmap,{opacity:{value:1}}]),vertexShader:fJ.meshnormal_vert,fragmentShader:fJ.meshnormal_frag},sprite:{uniforms:R0([ZJ.sprite,ZJ.fog]),vertexShader:fJ.sprite_vert,fragmentShader:fJ.sprite_frag},background:{uniforms:{uvTransform:{value:new vJ},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fJ.background_vert,fragmentShader:fJ.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vJ}},vertexShader:fJ.backgroundCube_vert,fragmentShader:fJ.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fJ.cube_vert,fragmentShader:fJ.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fJ.equirect_vert,fragmentShader:fJ.equirect_frag},distanceRGBA:{uniforms:R0([ZJ.common,ZJ.displacementmap,{referencePosition:{value:new f},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:fJ.distanceRGBA_vert,fragmentShader:fJ.distanceRGBA_frag},shadow:{uniforms:R0([ZJ.lights,ZJ.fog,{color:{value:new lJ(0)},opacity:{value:1}}]),vertexShader:fJ.shadow_vert,fragmentShader:fJ.shadow_frag}};n0.physical={uniforms:R0([n0.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vJ},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vJ},clearcoatNormalScale:{value:new cJ(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vJ},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vJ},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vJ},sheen:{value:0},sheenColor:{value:new lJ(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vJ},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vJ},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vJ},transmissionSamplerSize:{value:new cJ},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vJ},attenuationDistance:{value:0},attenuationColor:{value:new lJ(0)},specularColor:{value:new lJ(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vJ},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vJ},anisotropyVector:{value:new cJ},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vJ}}]),vertexShader:fJ.meshphysical_vert,fragmentShader:fJ.meshphysical_frag};var _6={r:0,b:0,g:0},P8=new m0,ZY=new H0;function WY(J,Q,$,Z,W,K,Y){let H=new lJ(0),X=K===!0?0:1,U,G,E=null,N=0,R=null;function L(V){let _=V.isScene===!0?V.background:null;if(_&&_.isTexture)_=(V.backgroundBlurriness>0?$:Q).get(_);return _}function M(V){let _=!1,v=L(V);if(v===null)D(H,X);else if(v&&v.isColor)D(v,1),_=!0;let C=J.xr.getEnvironmentBlendMode();if(C==="additive")Z.buffers.color.setClear(0,0,0,1,Y);else if(C==="alpha-blend")Z.buffers.color.setClear(0,0,0,0,Y);if(J.autoClear||_)Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function q(V,_){let v=L(_);if(v&&(v.isCubeTexture||v.mapping===R9)){if(G===void 0)G=new h0(new $9(1,1,1),new x0({name:"BackgroundCubeMaterial",uniforms:_8(n0.backgroundCube.uniforms),vertexShader:n0.backgroundCube.vertexShader,fragmentShader:n0.backgroundCube.fragmentShader,side:P0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),G.geometry.deleteAttribute("normal"),G.geometry.deleteAttribute("uv"),G.onBeforeRender=function(C,T,m){this.matrixWorld.copyPosition(m.matrixWorld)},Object.defineProperty(G.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),W.update(G);if(P8.copy(_.backgroundRotation),P8.x*=-1,P8.y*=-1,P8.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1)P8.y*=-1,P8.z*=-1;if(G.material.uniforms.envMap.value=v,G.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,G.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,G.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,G.material.uniforms.backgroundRotation.value.setFromMatrix4(ZY.makeRotationFromEuler(P8)),G.material.toneMapped=pJ.getTransfer(v.colorSpace)!==aJ,E!==v||N!==v.version||R!==J.toneMapping)G.material.needsUpdate=!0,E=v,N=v.version,R=J.toneMapping;G.layers.enableAll(),V.unshift(G,G.geometry,G.material,0,0,null)}else if(v&&v.isTexture){if(U===void 0)U=new h0(new _9(2,2),new x0({name:"BackgroundMaterial",uniforms:_8(n0.background.uniforms),vertexShader:n0.background.vertexShader,fragmentShader:n0.background.fragmentShader,side:i8,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),U.geometry.deleteAttribute("normal"),Object.defineProperty(U.material,"map",{get:function(){return this.uniforms.t2D.value}}),W.update(U);if(U.material.uniforms.t2D.value=v,U.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,U.material.toneMapped=pJ.getTransfer(v.colorSpace)!==aJ,v.matrixAutoUpdate===!0)v.updateMatrix();if(U.material.uniforms.uvTransform.value.copy(v.matrix),E!==v||N!==v.version||R!==J.toneMapping)U.material.needsUpdate=!0,E=v,N=v.version,R=J.toneMapping;U.layers.enableAll(),V.unshift(U,U.geometry,U.material,0,0,null)}}function D(V,_){V.getRGB(_6,s7(J)),Z.buffers.color.setClear(_6.r,_6.g,_6.b,_,Y)}function A(){if(G!==void 0)G.geometry.dispose(),G.material.dispose(),G=void 0;if(U!==void 0)U.geometry.dispose(),U.material.dispose(),U=void 0}return{getClearColor:function(){return H},setClearColor:function(V,_=1){H.set(V),X=_,D(H,X)},getClearAlpha:function(){return X},setClearAlpha:function(V){X=V,D(H,X)},render:M,addToRenderList:q,dispose:A}}function KY(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),Z={},W=N(null),K=W,Y=!1;function H(k,P,d,c,p){let o=!1,l=E(c,d,P);if(K!==l)K=l,U(K.object);if(o=R(k,c,d,p),o)L(k,c,d,p);if(p!==null)Q.update(p,J.ELEMENT_ARRAY_BUFFER);if(o||Y){if(Y=!1,_(k,P,d,c),p!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(p).buffer)}}function X(){return J.createVertexArray()}function U(k){return J.bindVertexArray(k)}function G(k){return J.deleteVertexArray(k)}function E(k,P,d){let c=d.wireframe===!0,p=Z[k.id];if(p===void 0)p={},Z[k.id]=p;let o=p[P.id];if(o===void 0)o={},p[P.id]=o;let l=o[c];if(l===void 0)l=N(X()),o[c]=l;return l}function N(k){let P=[],d=[],c=[];for(let p=0;p<$;p++)P[p]=0,d[p]=0,c[p]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:d,attributeDivisors:c,object:k,attributes:{},index:null}}function R(k,P,d,c){let p=K.attributes,o=P.attributes,l=0,r=d.getAttributes();for(let x in r)if(r[x].location>=0){let GJ=p[x],PJ=o[x];if(PJ===void 0){if(x==="instanceMatrix"&&k.instanceMatrix)PJ=k.instanceMatrix;if(x==="instanceColor"&&k.instanceColor)PJ=k.instanceColor}if(GJ===void 0)return!0;if(GJ.attribute!==PJ)return!0;if(PJ&&GJ.data!==PJ.data)return!0;l++}if(K.attributesNum!==l)return!0;if(K.index!==c)return!0;return!1}function L(k,P,d,c){let p={},o=P.attributes,l=0,r=d.getAttributes();for(let x in r)if(r[x].location>=0){let GJ=o[x];if(GJ===void 0){if(x==="instanceMatrix"&&k.instanceMatrix)GJ=k.instanceMatrix;if(x==="instanceColor"&&k.instanceColor)GJ=k.instanceColor}let PJ={};if(PJ.attribute=GJ,GJ&&GJ.data)PJ.data=GJ.data;p[x]=PJ,l++}K.attributes=p,K.attributesNum=l,K.index=c}function M(){let k=K.newAttributes;for(let P=0,d=k.length;P<d;P++)k[P]=0}function q(k){D(k,0)}function D(k,P){let{newAttributes:d,enabledAttributes:c,attributeDivisors:p}=K;if(d[k]=1,c[k]===0)J.enableVertexAttribArray(k),c[k]=1;if(p[k]!==P)J.vertexAttribDivisor(k,P),p[k]=P}function A(){let{newAttributes:k,enabledAttributes:P}=K;for(let d=0,c=P.length;d<c;d++)if(P[d]!==k[d])J.disableVertexAttribArray(d),P[d]=0}function V(k,P,d,c,p,o,l){if(l===!0)J.vertexAttribIPointer(k,P,d,p,o);else J.vertexAttribPointer(k,P,d,c,p,o)}function _(k,P,d,c){M();let p=c.attributes,o=d.getAttributes(),l=P.defaultAttributeValues;for(let r in o){let x=o[r];if(x.location>=0){let KJ=p[r];if(KJ===void 0){if(r==="instanceMatrix"&&k.instanceMatrix)KJ=k.instanceMatrix;if(r==="instanceColor"&&k.instanceColor)KJ=k.instanceColor}if(KJ!==void 0){let{normalized:GJ,itemSize:PJ}=KJ,xJ=Q.get(KJ);if(xJ===void 0)continue;let{buffer:W0,type:mJ,bytesPerElement:n}=xJ,WJ=mJ===J.INT||mJ===J.UNSIGNED_INT||KJ.gpuType===K7;if(KJ.isInterleavedBufferAttribute){let QJ=KJ.data,MJ=QJ.stride,TJ=KJ.offset;if(QJ.isInstancedInterleavedBuffer){for(let SJ=0;SJ<x.locationSize;SJ++)D(x.location+SJ,QJ.meshPerAttribute);if(k.isInstancedMesh!==!0&&c._maxInstanceCount===void 0)c._maxInstanceCount=QJ.meshPerAttribute*QJ.count}else for(let SJ=0;SJ<x.locationSize;SJ++)q(x.location+SJ);J.bindBuffer(J.ARRAY_BUFFER,W0);for(let SJ=0;SJ<x.locationSize;SJ++)V(x.location+SJ,PJ/x.locationSize,mJ,GJ,MJ*n,(TJ+PJ/x.locationSize*SJ)*n,WJ)}else{if(KJ.isInstancedBufferAttribute){for(let QJ=0;QJ<x.locationSize;QJ++)D(x.location+QJ,KJ.meshPerAttribute);if(k.isInstancedMesh!==!0&&c._maxInstanceCount===void 0)c._maxInstanceCount=KJ.meshPerAttribute*KJ.count}else for(let QJ=0;QJ<x.locationSize;QJ++)q(x.location+QJ);J.bindBuffer(J.ARRAY_BUFFER,W0);for(let QJ=0;QJ<x.locationSize;QJ++)V(x.location+QJ,PJ/x.locationSize,mJ,GJ,PJ*n,PJ/x.locationSize*QJ*n,WJ)}}else if(l!==void 0){let GJ=l[r];if(GJ!==void 0)switch(GJ.length){case 2:J.vertexAttrib2fv(x.location,GJ);break;case 3:J.vertexAttrib3fv(x.location,GJ);break;case 4:J.vertexAttrib4fv(x.location,GJ);break;default:J.vertexAttrib1fv(x.location,GJ)}}}}A()}function v(){m();for(let k in Z){let P=Z[k];for(let d in P){let c=P[d];for(let p in c)G(c[p].object),delete c[p];delete P[d]}delete Z[k]}}function C(k){if(Z[k.id]===void 0)return;let P=Z[k.id];for(let d in P){let c=P[d];for(let p in c)G(c[p].object),delete c[p];delete P[d]}delete Z[k.id]}function T(k){for(let P in Z){let d=Z[P];if(d[k.id]===void 0)continue;let c=d[k.id];for(let p in c)G(c[p].object),delete c[p];delete d[k.id]}}function m(){if(z(),Y=!0,K===W)return;K=W,U(K.object)}function z(){W.geometry=null,W.program=null,W.wireframe=!1}return{setup:H,reset:m,resetDefaultState:z,dispose:v,releaseStatesOfGeometry:C,releaseStatesOfProgram:T,initAttributes:M,enableAttribute:q,disableUnusedAttributes:A}}function HY(J,Q,$){let Z;function W(U){Z=U}function K(U,G){J.drawArrays(Z,U,G),$.update(G,Z,1)}function Y(U,G,E){if(E===0)return;J.drawArraysInstanced(Z,U,G,E),$.update(G,Z,E)}function H(U,G,E){if(E===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(Z,U,0,G,0,E);let R=0;for(let L=0;L<E;L++)R+=G[L];$.update(R,Z,1)}function X(U,G,E,N){if(E===0)return;let R=Q.get("WEBGL_multi_draw");if(R===null)for(let L=0;L<U.length;L++)Y(U[L],G[L],N[L]);else{R.multiDrawArraysInstancedWEBGL(Z,U,0,G,0,N,0,E);let L=0;for(let M=0;M<E;M++)L+=G[M]*N[M];$.update(L,Z,1)}}this.setMode=W,this.render=K,this.renderInstances=Y,this.renderMultiDraw=H,this.renderMultiDrawInstances=X}function YY(J,Q,$,Z){let W;function K(){if(W!==void 0)return W;if(Q.has("EXT_texture_filter_anisotropic")===!0){let T=Q.get("EXT_texture_filter_anisotropic");W=J.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else W=0;return W}function Y(T){if(T!==u0&&Z.convert(T)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function H(T){let m=T===k9&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(T!==G8&&Z.convert(T)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==E8&&!m)return!1;return!0}function X(T){if(T==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";T="mediump"}if(T==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let U=$.precision!==void 0?$.precision:"highp",G=X(U);if(G!==U)console.warn("THREE.WebGLRenderer:",U,"not supported, using",G,"instead."),U=G;let E=$.logarithmicDepthBuffer===!0,N=$.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),R=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),L=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=J.getParameter(J.MAX_TEXTURE_SIZE),q=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),D=J.getParameter(J.MAX_VERTEX_ATTRIBS),A=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),V=J.getParameter(J.MAX_VARYING_VECTORS),_=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),v=L>0,C=J.getParameter(J.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:K,getMaxPrecision:X,textureFormatReadable:Y,textureTypeReadable:H,precision:U,logarithmicDepthBuffer:E,reversedDepthBuffer:N,maxTextures:R,maxVertexTextures:L,maxTextureSize:M,maxCubemapSize:q,maxAttributes:D,maxVertexUniforms:A,maxVaryings:V,maxFragmentUniforms:_,vertexTextures:v,maxSamples:C}}function XY(J){let Q=this,$=null,Z=0,W=!1,K=!1,Y=new t0,H=new vJ,X={value:null,needsUpdate:!1};this.uniform=X,this.numPlanes=0,this.numIntersection=0,this.init=function(E,N){let R=E.length!==0||N||Z!==0||W;return W=N,Z=E.length,R},this.beginShadows=function(){K=!0,G(null)},this.endShadows=function(){K=!1},this.setGlobalState=function(E,N){$=G(E,N,0)},this.setState=function(E,N,R){let{clippingPlanes:L,clipIntersection:M,clipShadows:q}=E,D=J.get(E);if(!W||L===null||L.length===0||K&&!q)if(K)G(null);else U();else{let A=K?0:Z,V=A*4,_=D.clippingState||null;X.value=_,_=G(L,N,V,R);for(let v=0;v!==V;++v)_[v]=$[v];D.clippingState=_,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=A}};function U(){if(X.value!==$)X.value=$,X.needsUpdate=Z>0;Q.numPlanes=Z,Q.numIntersection=0}function G(E,N,R,L){let M=E!==null?E.length:0,q=null;if(M!==0){if(q=X.value,L!==!0||q===null){let D=R+M*4,A=N.matrixWorldInverse;if(H.getNormalMatrix(A),q===null||q.length<D)q=new Float32Array(D);for(let V=0,_=R;V!==M;++V,_+=4)Y.copy(E[V]).applyMatrix4(A,H),Y.normal.toArray(q,_),q[_+3]=Y.constant}X.value=q,X.needsUpdate=!0}return Q.numPlanes=M,Q.numIntersection=0,q}}function UY(J){let Q=new WeakMap;function $(Y,H){if(H===K6)Y.mapping=a8;else if(H===H6)Y.mapping=L8;return Y}function Z(Y){if(Y&&Y.isTexture){let H=Y.mapping;if(H===K6||H===H6)if(Q.has(Y)){let X=Q.get(Y).texture;return $(X,Y.mapping)}else{let X=Y.image;if(X&&X.height>0){let U=new o7(X.height);return U.fromEquirectangularTexture(J,Y),Q.set(Y,U),Y.addEventListener("dispose",W),$(U.texture,Y.mapping)}else return null}}return Y}function W(Y){let H=Y.target;H.removeEventListener("dispose",W);let X=Q.get(H);if(X!==void 0)Q.delete(H),X.dispose()}function K(){Q=new WeakMap}return{get:Z,dispose:K}}var K9=4,ZZ=[0.125,0.215,0.35,0.446,0.526,0.582],S8=20,OQ=new GQ,WZ=new lJ,RQ=null,FQ=0,MQ=0,kQ=!1,T8=(1+Math.sqrt(5))/2,W9=1/T8,KZ=[new f(-T8,W9,0),new f(T8,W9,0),new f(-W9,0,T8),new f(W9,0,T8),new f(0,T8,-W9),new f(0,T8,W9),new f(-1,1,-1),new f(1,1,-1),new f(-1,1,1),new f(1,1,1)],GY=new f;class VQ{constructor(J){this._renderer=J,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(J,Q=0,$=0.1,Z=100,W={}){let{size:K=256,position:Y=GY}=W;RQ=this._renderer.getRenderTarget(),FQ=this._renderer.getActiveCubeFace(),MQ=this._renderer.getActiveMipmapLevel(),kQ=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(K);let H=this._allocateTargets();if(H.depthBuffer=!0,this._sceneToCubeUV(J,$,Z,H,Y),Q>0)this._blur(H,0,0,Q);return this._applyPMREM(H),this._cleanup(H),H}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=XZ(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=YZ(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(J){this._lodMax=Math.floor(Math.log2(J)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let J=0;J<this._lodPlanes.length;J++)this._lodPlanes[J].dispose()}_cleanup(J){this._renderer.setRenderTarget(RQ,FQ,MQ),this._renderer.xr.enabled=kQ,J.scissorTest=!1,w6(J,0,0,J.width,J.height)}_fromTexture(J,Q){if(J.mapping===a8||J.mapping===L8)this._setSize(J.image.length===0?16:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);RQ=this._renderer.getRenderTarget(),FQ=this._renderer.getActiveCubeFace(),MQ=this._renderer.getActiveMipmapLevel(),kQ=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let $=Q||this._allocateTargets();return this._textureToCubeUV(J,$),this._applyPMREM($),this._cleanup($),$}_allocateTargets(){let J=3*Math.max(this._cubeSize,112),Q=4*this._cubeSize,$={magFilter:V8,minFilter:V8,generateMipmaps:!1,type:k9,format:u0,colorSpace:V9,depthBuffer:!1},Z=HZ(J,Q,$);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==J||this._pingPongRenderTarget.height!==Q){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=HZ(J,Q,$);let{_lodMax:W}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=EY(W)),this._blurMaterial=NY(W,J,Q)}return Z}_compileMaterial(J){let Q=new h0(this._lodPlanes[0],J);this._renderer.compile(Q,OQ)}_sceneToCubeUV(J,Q,$,Z,W){let H=new z0(90,1,Q,$),X=[1,-1,1,1,1,1],U=[1,1,1,-1,-1,-1],G=this._renderer,E=G.autoClear,N=G.toneMapping;if(G.getClearColor(WZ),G.toneMapping=Q8,G.autoClear=!1,G.state.buffers.depth.getReversed())G.setRenderTarget(Z),G.clearDepth(),G.setRenderTarget(null);let L=new R6({name:"PMREM.Background",side:P0,depthWrite:!1,depthTest:!1}),M=new h0(new $9,L),q=!1,D=J.background;if(D){if(D.isColor)L.color.copy(D),J.background=null,q=!0}else L.color.copy(WZ),q=!0;for(let A=0;A<6;A++){let V=A%3;if(V===0)H.up.set(0,X[A],0),H.position.set(W.x,W.y,W.z),H.lookAt(W.x+U[A],W.y,W.z);else if(V===1)H.up.set(0,0,X[A]),H.position.set(W.x,W.y,W.z),H.lookAt(W.x,W.y+U[A],W.z);else H.up.set(0,X[A],0),H.position.set(W.x,W.y,W.z),H.lookAt(W.x,W.y,W.z+U[A]);let _=this._cubeSize;if(w6(Z,V*_,A>2?_:0,_,_),G.setRenderTarget(Z),q)G.render(M,H);G.render(J,H)}M.geometry.dispose(),M.material.dispose(),G.toneMapping=N,G.autoClear=E,J.background=D}_textureToCubeUV(J,Q){let $=this._renderer,Z=J.mapping===a8||J.mapping===L8;if(Z){if(this._cubemapMaterial===null)this._cubemapMaterial=XZ();this._cubemapMaterial.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=YZ();let W=Z?this._cubemapMaterial:this._equirectMaterial,K=new h0(this._lodPlanes[0],W),Y=W.uniforms;Y.envMap.value=J;let H=this._cubeSize;w6(Q,0,0,3*H,2*H),$.setRenderTarget(Q),$.render(K,OQ)}_applyPMREM(J){let Q=this._renderer,$=Q.autoClear;Q.autoClear=!1;let Z=this._lodPlanes.length;for(let W=1;W<Z;W++){let K=Math.sqrt(this._sigmas[W]*this._sigmas[W]-this._sigmas[W-1]*this._sigmas[W-1]),Y=KZ[(Z-W-1)%KZ.length];this._blur(J,W-1,W,K,Y)}Q.autoClear=$}_blur(J,Q,$,Z,W){let K=this._pingPongRenderTarget;this._halfBlur(J,K,Q,$,Z,"latitudinal",W),this._halfBlur(K,J,$,$,Z,"longitudinal",W)}_halfBlur(J,Q,$,Z,W,K,Y){let H=this._renderer,X=this._blurMaterial;if(K!=="latitudinal"&&K!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let U=3,G=new h0(this._lodPlanes[Z],X),E=X.uniforms,N=this._sizeLods[$]-1,R=isFinite(W)?Math.PI/(2*N):2*Math.PI/(2*S8-1),L=W/R,M=isFinite(W)?1+Math.floor(U*L):S8;if(M>S8)console.warn(`sigmaRadians, ${W}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${S8}`);let q=[],D=0;for(let C=0;C<S8;++C){let T=C/L,m=Math.exp(-T*T/2);if(q.push(m),C===0)D+=m;else if(C<M)D+=2*m}for(let C=0;C<q.length;C++)q[C]=q[C]/D;if(E.envMap.value=J.texture,E.samples.value=M,E.weights.value=q,E.latitudinal.value=K==="latitudinal",Y)E.poleAxis.value=Y;let{_lodMax:A}=this;E.dTheta.value=R,E.mipInt.value=A-$;let V=this._sizeLods[Z],_=3*V*(Z>A-K9?Z-A+K9:0),v=4*(this._cubeSize-V);w6(Q,_,v,3*V,2*V),H.setRenderTarget(Q),H.render(G,OQ)}}function EY(J){let Q=[],$=[],Z=[],W=J,K=J-K9+1+ZZ.length;for(let Y=0;Y<K;Y++){let H=Math.pow(2,W);$.push(H);let X=1/H;if(Y>J-K9)X=ZZ[Y-J+K9-1];else if(Y===0)X=0;Z.push(X);let U=1/(H-2),G=-U,E=1+U,N=[G,G,E,G,E,E,G,G,E,E,G,E],R=6,L=6,M=3,q=2,D=1,A=new Float32Array(M*L*R),V=new Float32Array(q*L*R),_=new Float32Array(D*L*R);for(let C=0;C<R;C++){let T=C%3*2/3-1,m=C>2?0:-1,z=[T,m,0,T+0.6666666666666666,m,0,T+0.6666666666666666,m+1,0,T,m,0,T+0.6666666666666666,m+1,0,T,m+1,0];A.set(z,M*L*C),V.set(N,q*L*C);let k=[C,C,C,C,C,C];_.set(k,D*L*C)}let v=new c0;if(v.setAttribute("position",new C0(A,M)),v.setAttribute("uv",new C0(V,q)),v.setAttribute("faceIndex",new C0(_,D)),Q.push(v),W>K9)W--}return{lodPlanes:Q,sizeLods:$,sigmas:Z}}function HZ(J,Q,$){let Z=new $8(J,Q,$);return Z.texture.mapping=R9,Z.texture.name="PMREM.cubeUv",Z.scissorTest=!0,Z}function w6(J,Q,$,Z,W){J.viewport.set(Q,$,Z,W),J.scissor.set(Q,$,Z,W)}function NY(J,Q,$){let Z=new Float32Array(S8),W=new f(0,1,0);return new x0({name:"SphericalGaussianBlur",defines:{n:S8,CUBEUV_TEXEL_WIDTH:1/Q,CUBEUV_TEXEL_HEIGHT:1/$,CUBEUV_MAX_MIP:`${J}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:Z},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:W}},vertexShader:BQ(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:U8,depthTest:!1,depthWrite:!1})}function YZ(){return new x0({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:BQ(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:U8,depthTest:!1,depthWrite:!1})}function XZ(){return new x0({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:BQ(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:U8,depthTest:!1,depthWrite:!1})}function BQ(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function qY(J){let Q=new WeakMap,$=null;function Z(H){if(H&&H.isTexture){let X=H.mapping,U=X===K6||X===H6,G=X===a8||X===L8;if(U||G){let E=Q.get(H),N=E!==void 0?E.texture.pmremVersion:0;if(H.isRenderTargetTexture&&H.pmremVersion!==N){if($===null)$=new VQ(J);return E=U?$.fromEquirectangular(H,E):$.fromCubemap(H,E),E.texture.pmremVersion=H.pmremVersion,Q.set(H,E),E.texture}else if(E!==void 0)return E.texture;else{let R=H.image;if(U&&R&&R.height>0||G&&R&&W(R)){if($===null)$=new VQ(J);return E=U?$.fromEquirectangular(H):$.fromCubemap(H),E.texture.pmremVersion=H.pmremVersion,Q.set(H,E),H.addEventListener("dispose",K),E.texture}else return null}}}return H}function W(H){let X=0,U=6;for(let G=0;G<U;G++)if(H[G]!==void 0)X++;return X===U}function K(H){let X=H.target;X.removeEventListener("dispose",K);let U=Q.get(X);if(U!==void 0)Q.delete(X),U.dispose()}function Y(){if(Q=new WeakMap,$!==null)$.dispose(),$=null}return{get:Z,dispose:Y}}function DY(J){let Q={};function $(Z){if(Q[Z]!==void 0)return Q[Z];let W;switch(Z){case"WEBGL_depth_texture":W=J.getExtension("WEBGL_depth_texture")||J.getExtension("MOZ_WEBGL_depth_texture")||J.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":W=J.getExtension("EXT_texture_filter_anisotropic")||J.getExtension("MOZ_EXT_texture_filter_anisotropic")||J.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":W=J.getExtension("WEBGL_compressed_texture_s3tc")||J.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":W=J.getExtension("WEBGL_compressed_texture_pvrtc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:W=J.getExtension(Z)}return Q[Z]=W,W}return{has:function(Z){return $(Z)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(Z){let W=$(Z);if(W===null)s8("THREE.WebGLRenderer: "+Z+" extension not supported.");return W}}}function OY(J,Q,$,Z){let W={},K=new WeakMap;function Y(E){let N=E.target;if(N.index!==null)Q.remove(N.index);for(let L in N.attributes)Q.remove(N.attributes[L]);N.removeEventListener("dispose",Y),delete W[N.id];let R=K.get(N);if(R)Q.remove(R),K.delete(N);if(Z.releaseStatesOfGeometry(N),N.isInstancedBufferGeometry===!0)delete N._maxInstanceCount;$.memory.geometries--}function H(E,N){if(W[N.id]===!0)return N;return N.addEventListener("dispose",Y),W[N.id]=!0,$.memory.geometries++,N}function X(E){let N=E.attributes;for(let R in N)Q.update(N[R],J.ARRAY_BUFFER)}function U(E){let N=[],R=E.index,L=E.attributes.position,M=0;if(R!==null){let A=R.array;M=R.version;for(let V=0,_=A.length;V<_;V+=3){let v=A[V+0],C=A[V+1],T=A[V+2];N.push(v,C,C,T,T,v)}}else if(L!==void 0){let A=L.array;M=L.version;for(let V=0,_=A.length/3-1;V<_;V+=3){let v=V+0,C=V+1,T=V+2;N.push(v,C,C,T,T,v)}}else return;let q=new((l7(N))?M6:F6)(N,1);q.version=M;let D=K.get(E);if(D)Q.remove(D);K.set(E,q)}function G(E){let N=K.get(E);if(N){let R=E.index;if(R!==null){if(N.version<R.version)U(E)}}else U(E);return K.get(E)}return{get:H,update:X,getWireframeAttribute:G}}function RY(J,Q,$){let Z;function W(N){Z=N}let K,Y;function H(N){K=N.type,Y=N.bytesPerElement}function X(N,R){J.drawElements(Z,R,K,N*Y),$.update(R,Z,1)}function U(N,R,L){if(L===0)return;J.drawElementsInstanced(Z,R,K,N*Y,L),$.update(R,Z,L)}function G(N,R,L){if(L===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(Z,R,0,K,N,0,L);let q=0;for(let D=0;D<L;D++)q+=R[D];$.update(q,Z,1)}function E(N,R,L,M){if(L===0)return;let q=Q.get("WEBGL_multi_draw");if(q===null)for(let D=0;D<N.length;D++)U(N[D]/Y,R[D],M[D]);else{q.multiDrawElementsInstancedWEBGL(Z,R,0,K,N,0,M,0,L);let D=0;for(let A=0;A<L;A++)D+=R[A]*M[A];$.update(D,Z,1)}}this.setMode=W,this.setIndex=H,this.render=X,this.renderInstances=U,this.renderMultiDraw=G,this.renderMultiDrawInstances=E}function FY(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function Z(K,Y,H){switch($.calls++,Y){case J.TRIANGLES:$.triangles+=H*(K/3);break;case J.LINES:$.lines+=H*(K/2);break;case J.LINE_STRIP:$.lines+=H*(K-1);break;case J.LINE_LOOP:$.lines+=H*K;break;case J.POINTS:$.points+=H*K;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",Y);break}}function W(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:W,update:Z}}function MY(J,Q,$){let Z=new WeakMap,W=new Z0;function K(Y,H,X){let U=Y.morphTargetInfluences,G=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,E=G!==void 0?G.length:0,N=Z.get(H);if(N===void 0||N.count!==E){let z=function(){T.dispose(),Z.delete(H),H.removeEventListener("dispose",z)};if(N!==void 0)N.texture.dispose();let R=H.morphAttributes.position!==void 0,L=H.morphAttributes.normal!==void 0,M=H.morphAttributes.color!==void 0,q=H.morphAttributes.position||[],D=H.morphAttributes.normal||[],A=H.morphAttributes.color||[],V=0;if(R===!0)V=1;if(L===!0)V=2;if(M===!0)V=3;let _=H.attributes.position.count*V,v=1;if(_>Q.maxTextureSize)v=Math.ceil(_/Q.maxTextureSize),_=Q.maxTextureSize;let C=new Float32Array(_*v*4*E),T=new q6(C,_,v,E);T.type=E8,T.needsUpdate=!0;let m=V*4;for(let k=0;k<E;k++){let P=q[k],d=D[k],c=A[k],p=_*v*4*k;for(let o=0;o<P.count;o++){let l=o*m;if(R===!0)W.fromBufferAttribute(P,o),C[p+l+0]=W.x,C[p+l+1]=W.y,C[p+l+2]=W.z,C[p+l+3]=0;if(L===!0)W.fromBufferAttribute(d,o),C[p+l+4]=W.x,C[p+l+5]=W.y,C[p+l+6]=W.z,C[p+l+7]=0;if(M===!0)W.fromBufferAttribute(c,o),C[p+l+8]=W.x,C[p+l+9]=W.y,C[p+l+10]=W.z,C[p+l+11]=c.itemSize===4?W.w:1}}N={count:E,texture:T,size:new cJ(_,v)},Z.set(H,N),H.addEventListener("dispose",z)}if(Y.isInstancedMesh===!0&&Y.morphTexture!==null)X.getUniforms().setValue(J,"morphTexture",Y.morphTexture,$);else{let R=0;for(let M=0;M<U.length;M++)R+=U[M];let L=H.morphTargetsRelative?1:1-R;X.getUniforms().setValue(J,"morphTargetBaseInfluence",L),X.getUniforms().setValue(J,"morphTargetInfluences",U)}X.getUniforms().setValue(J,"morphTargetsTexture",N.texture,$),X.getUniforms().setValue(J,"morphTargetsTextureSize",N.size)}return{update:K}}function kY(J,Q,$,Z){let W=new WeakMap;function K(X){let U=Z.render.frame,G=X.geometry,E=Q.get(X,G);if(W.get(E)!==U)Q.update(E),W.set(E,U);if(X.isInstancedMesh){if(X.hasEventListener("dispose",H)===!1)X.addEventListener("dispose",H);if(W.get(X)!==U){if($.update(X.instanceMatrix,J.ARRAY_BUFFER),X.instanceColor!==null)$.update(X.instanceColor,J.ARRAY_BUFFER);W.set(X,U)}}if(X.isSkinnedMesh){let N=X.skeleton;if(W.get(N)!==U)N.update(),W.set(N,U)}return E}function Y(){W=new WeakMap}function H(X){let U=X.target;if(U.removeEventListener("dispose",H),$.remove(U.instanceMatrix),U.instanceColor!==null)$.remove(U.instanceColor)}return{update:K,dispose:Y}}var CZ=new M0,UZ=new z6(1,1),PZ=new q6,AZ=new n7,TZ=new L6,GZ=[],EZ=[],NZ=new Float32Array(16),qZ=new Float32Array(9),DZ=new Float32Array(4);function H9(J,Q,$){let Z=J[0];if(Z<=0||Z>0)return J;let W=Q*$,K=GZ[W];if(K===void 0)K=new Float32Array(W),GZ[W]=K;if(Q!==0){Z.toArray(K,0);for(let Y=1,H=0;Y!==Q;++Y)H+=$,J[Y].toArray(K,H)}return K}function X0(J,Q){if(J.length!==Q.length)return!1;for(let $=0,Z=J.length;$<Z;$++)if(J[$]!==Q[$])return!1;return!0}function U0(J,Q){for(let $=0,Z=Q.length;$<Z;$++)J[$]=Q[$]}function P6(J,Q){let $=EZ[Q];if($===void 0)$=new Int32Array(Q),EZ[Q]=$;for(let Z=0;Z!==Q;++Z)$[Z]=J.allocateTextureUnit();return $}function LY(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function VY(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(X0($,Q))return;J.uniform2fv(this.addr,Q),U0($,Q)}}function zY(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(X0($,Q))return;J.uniform3fv(this.addr,Q),U0($,Q)}}function BY(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(X0($,Q))return;J.uniform4fv(this.addr,Q),U0($,Q)}}function IY(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(X0($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),U0($,Q)}else{if(X0($,Z))return;DZ.set(Z),J.uniformMatrix2fv(this.addr,!1,DZ),U0($,Z)}}function _Y(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(X0($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),U0($,Q)}else{if(X0($,Z))return;qZ.set(Z),J.uniformMatrix3fv(this.addr,!1,qZ),U0($,Z)}}function wY(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(X0($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),U0($,Q)}else{if(X0($,Z))return;NZ.set(Z),J.uniformMatrix4fv(this.addr,!1,NZ),U0($,Z)}}function CY(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function PY(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(X0($,Q))return;J.uniform2iv(this.addr,Q),U0($,Q)}}function AY(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(X0($,Q))return;J.uniform3iv(this.addr,Q),U0($,Q)}}function TY(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(X0($,Q))return;J.uniform4iv(this.addr,Q),U0($,Q)}}function SY(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function jY(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(X0($,Q))return;J.uniform2uiv(this.addr,Q),U0($,Q)}}function yY(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(X0($,Q))return;J.uniform3uiv(this.addr,Q),U0($,Q)}}function vY(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(X0($,Q))return;J.uniform4uiv(this.addr,Q),U0($,Q)}}function fY(J,Q,$){let Z=this.cache,W=$.allocateTextureUnit();if(Z[0]!==W)J.uniform1i(this.addr,W),Z[0]=W;let K;if(this.type===J.SAMPLER_2D_SHADOW)UZ.compareFunction=p7,K=UZ;else K=CZ;$.setTexture2D(Q||K,W)}function bY(J,Q,$){let Z=this.cache,W=$.allocateTextureUnit();if(Z[0]!==W)J.uniform1i(this.addr,W),Z[0]=W;$.setTexture3D(Q||AZ,W)}function hY(J,Q,$){let Z=this.cache,W=$.allocateTextureUnit();if(Z[0]!==W)J.uniform1i(this.addr,W),Z[0]=W;$.setTextureCube(Q||TZ,W)}function xY(J,Q,$){let Z=this.cache,W=$.allocateTextureUnit();if(Z[0]!==W)J.uniform1i(this.addr,W),Z[0]=W;$.setTexture2DArray(Q||PZ,W)}function gY(J){switch(J){case 5126:return LY;case 35664:return VY;case 35665:return zY;case 35666:return BY;case 35674:return IY;case 35675:return _Y;case 35676:return wY;case 5124:case 35670:return CY;case 35667:case 35671:return PY;case 35668:case 35672:return AY;case 35669:case 35673:return TY;case 5125:return SY;case 36294:return jY;case 36295:return yY;case 36296:return vY;case 35678:case 36198:case 36298:case 36306:case 35682:return fY;case 35679:case 36299:case 36307:return bY;case 35680:case 36300:case 36308:case 36293:return hY;case 36289:case 36303:case 36311:case 36292:return xY}}function pY(J,Q){J.uniform1fv(this.addr,Q)}function mY(J,Q){let $=H9(Q,this.size,2);J.uniform2fv(this.addr,$)}function dY(J,Q){let $=H9(Q,this.size,3);J.uniform3fv(this.addr,$)}function lY(J,Q){let $=H9(Q,this.size,4);J.uniform4fv(this.addr,$)}function uY(J,Q){let $=H9(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function cY(J,Q){let $=H9(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function nY(J,Q){let $=H9(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function sY(J,Q){J.uniform1iv(this.addr,Q)}function iY(J,Q){J.uniform2iv(this.addr,Q)}function oY(J,Q){J.uniform3iv(this.addr,Q)}function aY(J,Q){J.uniform4iv(this.addr,Q)}function rY(J,Q){J.uniform1uiv(this.addr,Q)}function tY(J,Q){J.uniform2uiv(this.addr,Q)}function eY(J,Q){J.uniform3uiv(this.addr,Q)}function JX(J,Q){J.uniform4uiv(this.addr,Q)}function QX(J,Q,$){let Z=this.cache,W=Q.length,K=P6($,W);if(!X0(Z,K))J.uniform1iv(this.addr,K),U0(Z,K);for(let Y=0;Y!==W;++Y)$.setTexture2D(Q[Y]||CZ,K[Y])}function $X(J,Q,$){let Z=this.cache,W=Q.length,K=P6($,W);if(!X0(Z,K))J.uniform1iv(this.addr,K),U0(Z,K);for(let Y=0;Y!==W;++Y)$.setTexture3D(Q[Y]||AZ,K[Y])}function ZX(J,Q,$){let Z=this.cache,W=Q.length,K=P6($,W);if(!X0(Z,K))J.uniform1iv(this.addr,K),U0(Z,K);for(let Y=0;Y!==W;++Y)$.setTextureCube(Q[Y]||TZ,K[Y])}function WX(J,Q,$){let Z=this.cache,W=Q.length,K=P6($,W);if(!X0(Z,K))J.uniform1iv(this.addr,K),U0(Z,K);for(let Y=0;Y!==W;++Y)$.setTexture2DArray(Q[Y]||PZ,K[Y])}function KX(J){switch(J){case 5126:return pY;case 35664:return mY;case 35665:return dY;case 35666:return lY;case 35674:return uY;case 35675:return cY;case 35676:return nY;case 5124:case 35670:return sY;case 35667:case 35671:return iY;case 35668:case 35672:return oY;case 35669:case 35673:return aY;case 5125:return rY;case 36294:return tY;case 36295:return eY;case 36296:return JX;case 35678:case 36198:case 36298:case 36306:case 35682:return QX;case 35679:case 36299:case 36307:return $X;case 35680:case 36300:case 36308:case 36293:return ZX;case 36289:case 36303:case 36311:case 36292:return WX}}class SZ{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=gY(Q.type)}}class jZ{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=KX(Q.type)}}class yZ{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let Z=this.seq;for(let W=0,K=Z.length;W!==K;++W){let Y=Z[W];Y.setValue(J,Q[Y.id],$)}}}var LQ=/(\w+)(\])?(\[|\.)?/g;function OZ(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function HX(J,Q,$){let Z=J.name,W=Z.length;LQ.lastIndex=0;while(!0){let K=LQ.exec(Z),Y=LQ.lastIndex,H=K[1],X=K[2]==="]",U=K[3];if(X)H=H|0;if(U===void 0||U==="["&&Y+2===W){OZ($,U===void 0?new SZ(H,J,Q):new jZ(H,J,Q));break}else{let E=$.map[H];if(E===void 0)E=new yZ(H),OZ($,E);$=E}}}class C9{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let Z=0;Z<$;++Z){let W=J.getActiveUniform(Q,Z),K=J.getUniformLocation(Q,W.name);HX(W,K,this)}}setValue(J,Q,$,Z){let W=this.map[Q];if(W!==void 0)W.setValue(J,$,Z)}setOptional(J,Q,$){let Z=Q[$];if(Z!==void 0)this.setValue(J,$,Z)}static upload(J,Q,$,Z){for(let W=0,K=Q.length;W!==K;++W){let Y=Q[W],H=$[Y.id];if(H.needsUpdate!==!1)Y.setValue(J,H.value,Z)}}static seqWithValue(J,Q){let $=[];for(let Z=0,W=J.length;Z!==W;++Z){let K=J[Z];if(K.id in Q)$.push(K)}return $}}function RZ(J,Q,$){let Z=J.createShader(Q);return J.shaderSource(Z,$),J.compileShader(Z),Z}var YX=37297,XX=0;function UX(J,Q){let $=J.split(`
`),Z=[],W=Math.max(Q-6,0),K=Math.min(Q+6,$.length);for(let Y=W;Y<K;Y++){let H=Y+1;Z.push(`${H===Q?">":" "} ${H}: ${$[Y]}`)}return Z.join(`
`)}var FZ=new vJ;function GX(J){pJ._getMatrix(FZ,pJ.workingColorSpace,J);let Q=`mat3( ${FZ.elements.map(($)=>$.toFixed(4))} )`;switch(pJ.getTransfer(J)){case g7:return[Q,"LinearTransferOETF"];case aJ:return[Q,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function MZ(J,Q,$){let Z=J.getShaderParameter(Q,J.COMPILE_STATUS),K=(J.getShaderInfoLog(Q)||"").trim();if(Z&&K==="")return"";let Y=/ERROR: 0:(\d+)/.exec(K);if(Y){let H=parseInt(Y[1]);return $.toUpperCase()+`

`+K+`

`+UX(J.getShaderSource(Q),H)}else return K}function EX(J,Q){let $=GX(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( value.rgb * ${$[0]}, value.a ) );`,"}"].join(`
`)}function NX(J,Q){let $;switch(Q){case V$:$="Linear";break;case z$:$="Reinhard";break;case B$:$="Cineon";break;case I$:$="ACESFilmic";break;case w$:$="AgX";break;case C$:$="Neutral";break;case _$:$="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",Q),$="Linear"}return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var C6=new f;function qX(){pJ.getLuminanceCoefficients(C6);let J=C6.x.toFixed(4),Q=C6.y.toFixed(4),$=C6.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function DX(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(w9).join(`
`)}function OX(J){let Q=[];for(let $ in J){let Z=J[$];if(Z===!1)continue;Q.push("#define "+$+" "+Z)}return Q.join(`
`)}function RX(J,Q){let $={},Z=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let W=0;W<Z;W++){let K=J.getActiveAttrib(Q,W),Y=K.name,H=1;if(K.type===J.FLOAT_MAT2)H=2;if(K.type===J.FLOAT_MAT3)H=3;if(K.type===J.FLOAT_MAT4)H=4;$[Y]={type:K.type,location:J.getAttribLocation(Q,Y),locationSize:H}}return $}function w9(J){return J!==""}function kZ(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows)}function LZ(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var FX=/^[ \t]*#include +<([\w\d./]+)>/gm;function zQ(J){return J.replace(FX,kX)}var MX=new Map;function kX(J,Q){let $=fJ[Q];if($===void 0){let Z=MX.get(Q);if(Z!==void 0)$=fJ[Z],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',Q,Z);else throw Error("Can not resolve #include <"+Q+">")}return zQ($)}var LX=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function VZ(J){return J.replace(LX,VX)}function VX(J,Q,$,Z){let W="";for(let K=parseInt(Q);K<parseInt($);K++)W+=Z.replace(/\[\s*i\s*\]/g,"[ "+K+" ]").replace(/UNROLLED_LOOP_INDEX/g,K);return W}function zZ(J){let Q=`precision ${J.precision} float;
	precision ${J.precision} int;
	precision ${J.precision} sampler2D;
	precision ${J.precision} samplerCube;
	precision ${J.precision} sampler3D;
	precision ${J.precision} sampler2DArray;
	precision ${J.precision} sampler2DShadow;
	precision ${J.precision} samplerCubeShadow;
	precision ${J.precision} sampler2DArrayShadow;
	precision ${J.precision} isampler2D;
	precision ${J.precision} isampler3D;
	precision ${J.precision} isamplerCube;
	precision ${J.precision} isampler2DArray;
	precision ${J.precision} usampler2D;
	precision ${J.precision} usampler3D;
	precision ${J.precision} usamplerCube;
	precision ${J.precision} usampler2DArray;
	`;if(J.precision==="highp")Q+=`
#define HIGH_PRECISION`;else if(J.precision==="mediump")Q+=`
#define MEDIUM_PRECISION`;else if(J.precision==="lowp")Q+=`
#define LOW_PRECISION`;return Q}function zX(J){let Q="SHADOWMAP_TYPE_BASIC";if(J.shadowMapType===$7)Q="SHADOWMAP_TYPE_PCF";else if(J.shadowMapType===rQ)Q="SHADOWMAP_TYPE_PCF_SOFT";else if(J.shadowMapType===d0)Q="SHADOWMAP_TYPE_VSM";return Q}function BX(J){let Q="ENVMAP_TYPE_CUBE";if(J.envMap)switch(J.envMapMode){case a8:case L8:Q="ENVMAP_TYPE_CUBE";break;case R9:Q="ENVMAP_TYPE_CUBE_UV";break}return Q}function IX(J){let Q="ENVMAP_MODE_REFLECTION";if(J.envMap)switch(J.envMapMode){case L8:Q="ENVMAP_MODE_REFRACTION";break}return Q}function _X(J){let Q="ENVMAP_BLENDING_NONE";if(J.envMap)switch(J.combine){case M$:Q="ENVMAP_BLENDING_MULTIPLY";break;case k$:Q="ENVMAP_BLENDING_MIX";break;case L$:Q="ENVMAP_BLENDING_ADD";break}return Q}function wX(J){let Q=J.envMapCubeUVHeight;if(Q===null)return null;let $=Math.log2(Q)-2,Z=1/Q;return{texelWidth:1/(3*Math.max(Math.pow(2,$),112)),texelHeight:Z,maxMip:$}}function CX(J,Q,$,Z){let W=J.getContext(),K=$.defines,Y=$.vertexShader,H=$.fragmentShader,X=zX($),U=BX($),G=IX($),E=_X($),N=wX($),R=DX($),L=OX(K),M=W.createProgram(),q,D,A=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(q=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,L].filter(w9).join(`
`),q.length>0)q+=`
`;if(D=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,L].filter(w9).join(`
`),D.length>0)D+=`
`}else q=[zZ($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,L,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+G:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+X:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(w9).join(`
`),D=[zZ($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,L,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+U:"",$.envMap?"#define "+G:"",$.envMap?"#define "+E:"",N?"#define CUBEUV_TEXEL_WIDTH "+N.texelWidth:"",N?"#define CUBEUV_TEXEL_HEIGHT "+N.texelHeight:"",N?"#define CUBEUV_MAX_MIP "+N.maxMip+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor||$.batchingColor?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+X:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==Q8?"#define TONE_MAPPING":"",$.toneMapping!==Q8?fJ.tonemapping_pars_fragment:"",$.toneMapping!==Q8?NX("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",fJ.colorspace_pars_fragment,EX("linearToOutputTexel",$.outputColorSpace),qX(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(w9).join(`
`);if(Y=zQ(Y),Y=kZ(Y,$),Y=LZ(Y,$),H=zQ(H),H=kZ(H,$),H=LZ(H,$),Y=VZ(Y),H=VZ(H),$.isRawShaderMaterial!==!0)A=`#version 300 es
`,q=[R,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+q,D=["#define varying in",$.glslVersion===m7?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===m7?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+D;let V=A+q+Y,_=A+D+H,v=RZ(W,W.VERTEX_SHADER,V),C=RZ(W,W.FRAGMENT_SHADER,_);if(W.attachShader(M,v),W.attachShader(M,C),$.index0AttributeName!==void 0)W.bindAttribLocation(M,0,$.index0AttributeName);else if($.morphTargets===!0)W.bindAttribLocation(M,0,"position");W.linkProgram(M);function T(P){if(J.debug.checkShaderErrors){let d=W.getProgramInfoLog(M)||"",c=W.getShaderInfoLog(v)||"",p=W.getShaderInfoLog(C)||"",o=d.trim(),l=c.trim(),r=p.trim(),x=!0,KJ=!0;if(W.getProgramParameter(M,W.LINK_STATUS)===!1)if(x=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(W,M,v,C);else{let GJ=MZ(W,v,"vertex"),PJ=MZ(W,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+W.getError()+" - VALIDATE_STATUS "+W.getProgramParameter(M,W.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+o+`
`+GJ+`
`+PJ)}else if(o!=="")console.warn("THREE.WebGLProgram: Program Info Log:",o);else if(l===""||r==="")KJ=!1;if(KJ)P.diagnostics={runnable:x,programLog:o,vertexShader:{log:l,prefix:q},fragmentShader:{log:r,prefix:D}}}W.deleteShader(v),W.deleteShader(C),m=new C9(W,M),z=RX(W,M)}let m;this.getUniforms=function(){if(m===void 0)T(this);return m};let z;this.getAttributes=function(){if(z===void 0)T(this);return z};let k=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(k===!1)k=W.getProgramParameter(M,YX);return k},this.destroy=function(){Z.releaseStatesOfProgram(this),W.deleteProgram(M),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=XX++,this.cacheKey=Q,this.usedTimes=1,this.program=M,this.vertexShader=v,this.fragmentShader=C,this}var PX=0;class vZ{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J){let{vertexShader:Q,fragmentShader:$}=J,Z=this._getShaderStage(Q),W=this._getShaderStage($),K=this._getShaderCacheForMaterial(J);if(K.has(Z)===!1)K.add(Z),Z.usedTimes++;if(K.has(W)===!1)K.add(W),W.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderID(J){return this._getShaderStage(J.vertexShader).id}getFragmentShaderID(J){return this._getShaderStage(J.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new fZ(J),Q.set(J,$);return $}}class fZ{constructor(J){this.id=PX++,this.code=J,this.usedTimes=0}}function AX(J,Q,$,Z,W,K,Y){let H=new O6,X=new vZ,U=new Set,G=[],E=W.logarithmicDepthBuffer,N=W.vertexTextures,R=W.precision,L={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(z){if(U.add(z),z===0)return"uv";return`uv${z}`}function q(z,k,P,d,c){let p=d.fog,o=c.geometry,l=z.isMeshStandardMaterial?d.environment:null,r=(z.isMeshStandardMaterial?$:Q).get(z.envMap||l),x=!!r&&r.mapping===R9?r.image.height:null,KJ=L[z.type];if(z.precision!==null){if(R=W.getMaxPrecision(z.precision),R!==z.precision)console.warn("THREE.WebGLProgram.getParameters:",z.precision,"not supported, using",R,"instead.")}let GJ=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,PJ=GJ!==void 0?GJ.length:0,xJ=0;if(o.morphAttributes.position!==void 0)xJ=1;if(o.morphAttributes.normal!==void 0)xJ=2;if(o.morphAttributes.color!==void 0)xJ=3;let W0,mJ,n,WJ;if(KJ){let nJ=n0[KJ];W0=nJ.vertexShader,mJ=nJ.fragmentShader}else W0=z.vertexShader,mJ=z.fragmentShader,X.update(z),n=X.getVertexShaderID(z),WJ=X.getFragmentShaderID(z);let QJ=J.getRenderTarget(),MJ=J.state.buffers.depth.getReversed(),TJ=c.isInstancedMesh===!0,SJ=c.isBatchedMesh===!0,G0=!!z.map,I=!!z.matcap,tJ=!!r,yJ=!!z.aoMap,AJ=!!z.lightMap,RJ=!!z.bumpMap,eJ=!!z.normalMap,VJ=!!z.displacementMap,IJ=!!z.emissiveMap,q0=!!z.metalnessMap,E0=!!z.roughnessMap,K0=z.anisotropy>0,B=z.clearcoat>0,O=z.dispersion>0,y=z.iridescence>0,u=z.sheen>0,i=z.transmission>0,g=K0&&!!z.anisotropyMap,NJ=B&&!!z.clearcoatMap,JJ=B&&!!z.clearcoatNormalMap,FJ=B&&!!z.clearcoatRoughnessMap,wJ=y&&!!z.iridescenceMap,e=y&&!!z.iridescenceThicknessMap,XJ=u&&!!z.sheenColorMap,kJ=u&&!!z.sheenRoughnessMap,LJ=!!z.specularMap,UJ=!!z.specularColorMap,bJ=!!z.specularIntensityMap,w=i&&!!z.transmissionMap,HJ=i&&!!z.thicknessMap,$J=!!z.gradientMap,qJ=!!z.alphaMap,a=z.alphaTest>0,s=!!z.alphaHash,OJ=!!z.extensions,jJ=Q8;if(z.toneMapped){if(QJ===null||QJ.isXRRenderTarget===!0)jJ=J.toneMapping}let iJ={shaderID:KJ,shaderType:z.type,shaderName:z.name,vertexShader:W0,fragmentShader:mJ,defines:z.defines,customVertexShaderID:n,customFragmentShaderID:WJ,isRawShaderMaterial:z.isRawShaderMaterial===!0,glslVersion:z.glslVersion,precision:R,batching:SJ,batchingColor:SJ&&c._colorsTexture!==null,instancing:TJ,instancingColor:TJ&&c.instanceColor!==null,instancingMorph:TJ&&c.morphTexture!==null,supportsVertexTextures:N,outputColorSpace:QJ===null?J.outputColorSpace:QJ.isXRRenderTarget===!0?QJ.texture.colorSpace:V9,alphaToCoverage:!!z.alphaToCoverage,map:G0,matcap:I,envMap:tJ,envMapMode:tJ&&r.mapping,envMapCubeUVHeight:x,aoMap:yJ,lightMap:AJ,bumpMap:RJ,normalMap:eJ,displacementMap:N&&VJ,emissiveMap:IJ,normalMapObjectSpace:eJ&&z.normalMapType===d$,normalMapTangentSpace:eJ&&z.normalMapType===m$,metalnessMap:q0,roughnessMap:E0,anisotropy:K0,anisotropyMap:g,clearcoat:B,clearcoatMap:NJ,clearcoatNormalMap:JJ,clearcoatRoughnessMap:FJ,dispersion:O,iridescence:y,iridescenceMap:wJ,iridescenceThicknessMap:e,sheen:u,sheenColorMap:XJ,sheenRoughnessMap:kJ,specularMap:LJ,specularColorMap:UJ,specularIntensityMap:bJ,transmission:i,transmissionMap:w,thicknessMap:HJ,gradientMap:$J,opaque:z.transparent===!1&&z.blending===D9&&z.alphaToCoverage===!1,alphaMap:qJ,alphaTest:a,alphaHash:s,combine:z.combine,mapUv:G0&&M(z.map.channel),aoMapUv:yJ&&M(z.aoMap.channel),lightMapUv:AJ&&M(z.lightMap.channel),bumpMapUv:RJ&&M(z.bumpMap.channel),normalMapUv:eJ&&M(z.normalMap.channel),displacementMapUv:VJ&&M(z.displacementMap.channel),emissiveMapUv:IJ&&M(z.emissiveMap.channel),metalnessMapUv:q0&&M(z.metalnessMap.channel),roughnessMapUv:E0&&M(z.roughnessMap.channel),anisotropyMapUv:g&&M(z.anisotropyMap.channel),clearcoatMapUv:NJ&&M(z.clearcoatMap.channel),clearcoatNormalMapUv:JJ&&M(z.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:FJ&&M(z.clearcoatRoughnessMap.channel),iridescenceMapUv:wJ&&M(z.iridescenceMap.channel),iridescenceThicknessMapUv:e&&M(z.iridescenceThicknessMap.channel),sheenColorMapUv:XJ&&M(z.sheenColorMap.channel),sheenRoughnessMapUv:kJ&&M(z.sheenRoughnessMap.channel),specularMapUv:LJ&&M(z.specularMap.channel),specularColorMapUv:UJ&&M(z.specularColorMap.channel),specularIntensityMapUv:bJ&&M(z.specularIntensityMap.channel),transmissionMapUv:w&&M(z.transmissionMap.channel),thicknessMapUv:HJ&&M(z.thicknessMap.channel),alphaMapUv:qJ&&M(z.alphaMap.channel),vertexTangents:!!o.attributes.tangent&&(eJ||K0),vertexColors:z.vertexColors,vertexAlphas:z.vertexColors===!0&&!!o.attributes.color&&o.attributes.color.itemSize===4,pointsUvs:c.isPoints===!0&&!!o.attributes.uv&&(G0||qJ),fog:!!p,useFog:z.fog===!0,fogExp2:!!p&&p.isFogExp2,flatShading:z.flatShading===!0&&z.wireframe===!1,sizeAttenuation:z.sizeAttenuation===!0,logarithmicDepthBuffer:E,reversedDepthBuffer:MJ,skinning:c.isSkinnedMesh===!0,morphTargets:o.morphAttributes.position!==void 0,morphNormals:o.morphAttributes.normal!==void 0,morphColors:o.morphAttributes.color!==void 0,morphTargetsCount:PJ,morphTextureStride:xJ,numDirLights:k.directional.length,numPointLights:k.point.length,numSpotLights:k.spot.length,numSpotLightMaps:k.spotLightMap.length,numRectAreaLights:k.rectArea.length,numHemiLights:k.hemi.length,numDirLightShadows:k.directionalShadowMap.length,numPointLightShadows:k.pointShadowMap.length,numSpotLightShadows:k.spotShadowMap.length,numSpotLightShadowsWithMaps:k.numSpotLightShadowsWithMaps,numLightProbes:k.numLightProbes,numClippingPlanes:Y.numPlanes,numClipIntersection:Y.numIntersection,dithering:z.dithering,shadowMapEnabled:J.shadowMap.enabled&&P.length>0,shadowMapType:J.shadowMap.type,toneMapping:jJ,decodeVideoTexture:G0&&z.map.isVideoTexture===!0&&pJ.getTransfer(z.map.colorSpace)===aJ,decodeVideoTextureEmissive:IJ&&z.emissiveMap.isVideoTexture===!0&&pJ.getTransfer(z.emissiveMap.colorSpace)===aJ,premultipliedAlpha:z.premultipliedAlpha,doubleSided:z.side===l0,flipSided:z.side===P0,useDepthPacking:z.depthPacking>=0,depthPacking:z.depthPacking||0,index0AttributeName:z.index0AttributeName,extensionClipCullDistance:OJ&&z.extensions.clipCullDistance===!0&&Z.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(OJ&&z.extensions.multiDraw===!0||SJ)&&Z.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:Z.has("KHR_parallel_shader_compile"),customProgramCacheKey:z.customProgramCacheKey()};return iJ.vertexUv1s=U.has(1),iJ.vertexUv2s=U.has(2),iJ.vertexUv3s=U.has(3),U.clear(),iJ}function D(z){let k=[];if(z.shaderID)k.push(z.shaderID);else k.push(z.customVertexShaderID),k.push(z.customFragmentShaderID);if(z.defines!==void 0)for(let P in z.defines)k.push(P),k.push(z.defines[P]);if(z.isRawShaderMaterial===!1)A(k,z),V(k,z),k.push(J.outputColorSpace);return k.push(z.customProgramCacheKey),k.join()}function A(z,k){z.push(k.precision),z.push(k.outputColorSpace),z.push(k.envMapMode),z.push(k.envMapCubeUVHeight),z.push(k.mapUv),z.push(k.alphaMapUv),z.push(k.lightMapUv),z.push(k.aoMapUv),z.push(k.bumpMapUv),z.push(k.normalMapUv),z.push(k.displacementMapUv),z.push(k.emissiveMapUv),z.push(k.metalnessMapUv),z.push(k.roughnessMapUv),z.push(k.anisotropyMapUv),z.push(k.clearcoatMapUv),z.push(k.clearcoatNormalMapUv),z.push(k.clearcoatRoughnessMapUv),z.push(k.iridescenceMapUv),z.push(k.iridescenceThicknessMapUv),z.push(k.sheenColorMapUv),z.push(k.sheenRoughnessMapUv),z.push(k.specularMapUv),z.push(k.specularColorMapUv),z.push(k.specularIntensityMapUv),z.push(k.transmissionMapUv),z.push(k.thicknessMapUv),z.push(k.combine),z.push(k.fogExp2),z.push(k.sizeAttenuation),z.push(k.morphTargetsCount),z.push(k.morphAttributeCount),z.push(k.numDirLights),z.push(k.numPointLights),z.push(k.numSpotLights),z.push(k.numSpotLightMaps),z.push(k.numHemiLights),z.push(k.numRectAreaLights),z.push(k.numDirLightShadows),z.push(k.numPointLightShadows),z.push(k.numSpotLightShadows),z.push(k.numSpotLightShadowsWithMaps),z.push(k.numLightProbes),z.push(k.shadowMapType),z.push(k.toneMapping),z.push(k.numClippingPlanes),z.push(k.numClipIntersection),z.push(k.depthPacking)}function V(z,k){if(H.disableAll(),k.supportsVertexTextures)H.enable(0);if(k.instancing)H.enable(1);if(k.instancingColor)H.enable(2);if(k.instancingMorph)H.enable(3);if(k.matcap)H.enable(4);if(k.envMap)H.enable(5);if(k.normalMapObjectSpace)H.enable(6);if(k.normalMapTangentSpace)H.enable(7);if(k.clearcoat)H.enable(8);if(k.iridescence)H.enable(9);if(k.alphaTest)H.enable(10);if(k.vertexColors)H.enable(11);if(k.vertexAlphas)H.enable(12);if(k.vertexUv1s)H.enable(13);if(k.vertexUv2s)H.enable(14);if(k.vertexUv3s)H.enable(15);if(k.vertexTangents)H.enable(16);if(k.anisotropy)H.enable(17);if(k.alphaHash)H.enable(18);if(k.batching)H.enable(19);if(k.dispersion)H.enable(20);if(k.batchingColor)H.enable(21);if(k.gradientMap)H.enable(22);if(z.push(H.mask),H.disableAll(),k.fog)H.enable(0);if(k.useFog)H.enable(1);if(k.flatShading)H.enable(2);if(k.logarithmicDepthBuffer)H.enable(3);if(k.reversedDepthBuffer)H.enable(4);if(k.skinning)H.enable(5);if(k.morphTargets)H.enable(6);if(k.morphNormals)H.enable(7);if(k.morphColors)H.enable(8);if(k.premultipliedAlpha)H.enable(9);if(k.shadowMapEnabled)H.enable(10);if(k.doubleSided)H.enable(11);if(k.flipSided)H.enable(12);if(k.useDepthPacking)H.enable(13);if(k.dithering)H.enable(14);if(k.transmission)H.enable(15);if(k.sheen)H.enable(16);if(k.opaque)H.enable(17);if(k.pointsUvs)H.enable(18);if(k.decodeVideoTexture)H.enable(19);if(k.decodeVideoTextureEmissive)H.enable(20);if(k.alphaToCoverage)H.enable(21);z.push(H.mask)}function _(z){let k=L[z.type],P;if(k){let d=n0[k];P=JZ.clone(d.uniforms)}else P=z.uniforms;return P}function v(z,k){let P;for(let d=0,c=G.length;d<c;d++){let p=G[d];if(p.cacheKey===k){P=p,++P.usedTimes;break}}if(P===void 0)P=new CX(J,k,z,K),G.push(P);return P}function C(z){if(--z.usedTimes===0){let k=G.indexOf(z);G[k]=G[G.length-1],G.pop(),z.destroy()}}function T(z){X.remove(z)}function m(){X.dispose()}return{getParameters:q,getProgramCacheKey:D,getUniforms:_,acquireProgram:v,releaseProgram:C,releaseShaderCache:T,programs:G,dispose:m}}function TX(){let J=new WeakMap;function Q(Y){return J.has(Y)}function $(Y){let H=J.get(Y);if(H===void 0)H={},J.set(Y,H);return H}function Z(Y){J.delete(Y)}function W(Y,H,X){J.get(Y)[H]=X}function K(){J=new WeakMap}return{has:Q,get:$,remove:Z,update:W,dispose:K}}function SX(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function BZ(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function IZ(){let J=[],Q=0,$=[],Z=[],W=[];function K(){Q=0,$.length=0,Z.length=0,W.length=0}function Y(E,N,R,L,M,q){let D=J[Q];if(D===void 0)D={id:E.id,object:E,geometry:N,material:R,groupOrder:L,renderOrder:E.renderOrder,z:M,group:q},J[Q]=D;else D.id=E.id,D.object=E,D.geometry=N,D.material=R,D.groupOrder=L,D.renderOrder=E.renderOrder,D.z=M,D.group=q;return Q++,D}function H(E,N,R,L,M,q){let D=Y(E,N,R,L,M,q);if(R.transmission>0)Z.push(D);else if(R.transparent===!0)W.push(D);else $.push(D)}function X(E,N,R,L,M,q){let D=Y(E,N,R,L,M,q);if(R.transmission>0)Z.unshift(D);else if(R.transparent===!0)W.unshift(D);else $.unshift(D)}function U(E,N){if($.length>1)$.sort(E||SX);if(Z.length>1)Z.sort(N||BZ);if(W.length>1)W.sort(N||BZ)}function G(){for(let E=Q,N=J.length;E<N;E++){let R=J[E];if(R.id===null)break;R.id=null,R.object=null,R.geometry=null,R.material=null,R.group=null}}return{opaque:$,transmissive:Z,transparent:W,init:K,push:H,unshift:X,finish:G,sort:U}}function jX(){let J=new WeakMap;function Q(Z,W){let K=J.get(Z),Y;if(K===void 0)Y=new IZ,J.set(Z,[Y]);else if(W>=K.length)Y=new IZ,K.push(Y);else Y=K[W];return Y}function $(){J=new WeakMap}return{get:Q,dispose:$}}function yX(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"DirectionalLight":$={direction:new f,color:new lJ};break;case"SpotLight":$={position:new f,direction:new f,color:new lJ,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new f,color:new lJ,distance:0,decay:0};break;case"HemisphereLight":$={direction:new f,skyColor:new lJ,groundColor:new lJ};break;case"RectAreaLight":$={color:new lJ,position:new f,halfWidth:new f,halfHeight:new f};break}return J[Q.id]=$,$}}}function vX(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new cJ};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new cJ};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new cJ,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var fX=0;function bX(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function hX(J){let Q=new yX,$=vX(),Z={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let U=0;U<9;U++)Z.probe.push(new f);let W=new f,K=new H0,Y=new H0;function H(U){let G=0,E=0,N=0;for(let z=0;z<9;z++)Z.probe[z].set(0,0,0);let R=0,L=0,M=0,q=0,D=0,A=0,V=0,_=0,v=0,C=0,T=0;U.sort(bX);for(let z=0,k=U.length;z<k;z++){let P=U[z],d=P.color,c=P.intensity,p=P.distance,o=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)G+=d.r*c,E+=d.g*c,N+=d.b*c;else if(P.isLightProbe){for(let l=0;l<9;l++)Z.probe[l].addScaledVector(P.sh.coefficients[l],c);T++}else if(P.isDirectionalLight){let l=Q.get(P);if(l.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let r=P.shadow,x=$.get(P);x.shadowIntensity=r.intensity,x.shadowBias=r.bias,x.shadowNormalBias=r.normalBias,x.shadowRadius=r.radius,x.shadowMapSize=r.mapSize,Z.directionalShadow[R]=x,Z.directionalShadowMap[R]=o,Z.directionalShadowMatrix[R]=P.shadow.matrix,A++}Z.directional[R]=l,R++}else if(P.isSpotLight){let l=Q.get(P);l.position.setFromMatrixPosition(P.matrixWorld),l.color.copy(d).multiplyScalar(c),l.distance=p,l.coneCos=Math.cos(P.angle),l.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),l.decay=P.decay,Z.spot[M]=l;let r=P.shadow;if(P.map){if(Z.spotLightMap[v]=P.map,v++,r.updateMatrices(P),P.castShadow)C++}if(Z.spotLightMatrix[M]=r.matrix,P.castShadow){let x=$.get(P);x.shadowIntensity=r.intensity,x.shadowBias=r.bias,x.shadowNormalBias=r.normalBias,x.shadowRadius=r.radius,x.shadowMapSize=r.mapSize,Z.spotShadow[M]=x,Z.spotShadowMap[M]=o,_++}M++}else if(P.isRectAreaLight){let l=Q.get(P);l.color.copy(d).multiplyScalar(c),l.halfWidth.set(P.width*0.5,0,0),l.halfHeight.set(0,P.height*0.5,0),Z.rectArea[q]=l,q++}else if(P.isPointLight){let l=Q.get(P);if(l.color.copy(P.color).multiplyScalar(P.intensity),l.distance=P.distance,l.decay=P.decay,P.castShadow){let r=P.shadow,x=$.get(P);x.shadowIntensity=r.intensity,x.shadowBias=r.bias,x.shadowNormalBias=r.normalBias,x.shadowRadius=r.radius,x.shadowMapSize=r.mapSize,x.shadowCameraNear=r.camera.near,x.shadowCameraFar=r.camera.far,Z.pointShadow[L]=x,Z.pointShadowMap[L]=o,Z.pointShadowMatrix[L]=P.shadow.matrix,V++}Z.point[L]=l,L++}else if(P.isHemisphereLight){let l=Q.get(P);l.skyColor.copy(P.color).multiplyScalar(c),l.groundColor.copy(P.groundColor).multiplyScalar(c),Z.hemi[D]=l,D++}}if(q>0)if(J.has("OES_texture_float_linear")===!0)Z.rectAreaLTC1=ZJ.LTC_FLOAT_1,Z.rectAreaLTC2=ZJ.LTC_FLOAT_2;else Z.rectAreaLTC1=ZJ.LTC_HALF_1,Z.rectAreaLTC2=ZJ.LTC_HALF_2;Z.ambient[0]=G,Z.ambient[1]=E,Z.ambient[2]=N;let m=Z.hash;if(m.directionalLength!==R||m.pointLength!==L||m.spotLength!==M||m.rectAreaLength!==q||m.hemiLength!==D||m.numDirectionalShadows!==A||m.numPointShadows!==V||m.numSpotShadows!==_||m.numSpotMaps!==v||m.numLightProbes!==T)Z.directional.length=R,Z.spot.length=M,Z.rectArea.length=q,Z.point.length=L,Z.hemi.length=D,Z.directionalShadow.length=A,Z.directionalShadowMap.length=A,Z.pointShadow.length=V,Z.pointShadowMap.length=V,Z.spotShadow.length=_,Z.spotShadowMap.length=_,Z.directionalShadowMatrix.length=A,Z.pointShadowMatrix.length=V,Z.spotLightMatrix.length=_+v-C,Z.spotLightMap.length=v,Z.numSpotLightShadowsWithMaps=C,Z.numLightProbes=T,m.directionalLength=R,m.pointLength=L,m.spotLength=M,m.rectAreaLength=q,m.hemiLength=D,m.numDirectionalShadows=A,m.numPointShadows=V,m.numSpotShadows=_,m.numSpotMaps=v,m.numLightProbes=T,Z.version=fX++}function X(U,G){let E=0,N=0,R=0,L=0,M=0,q=G.matrixWorldInverse;for(let D=0,A=U.length;D<A;D++){let V=U[D];if(V.isDirectionalLight){let _=Z.directional[E];_.direction.setFromMatrixPosition(V.matrixWorld),W.setFromMatrixPosition(V.target.matrixWorld),_.direction.sub(W),_.direction.transformDirection(q),E++}else if(V.isSpotLight){let _=Z.spot[R];_.position.setFromMatrixPosition(V.matrixWorld),_.position.applyMatrix4(q),_.direction.setFromMatrixPosition(V.matrixWorld),W.setFromMatrixPosition(V.target.matrixWorld),_.direction.sub(W),_.direction.transformDirection(q),R++}else if(V.isRectAreaLight){let _=Z.rectArea[L];_.position.setFromMatrixPosition(V.matrixWorld),_.position.applyMatrix4(q),Y.identity(),K.copy(V.matrixWorld),K.premultiply(q),Y.extractRotation(K),_.halfWidth.set(V.width*0.5,0,0),_.halfHeight.set(0,V.height*0.5,0),_.halfWidth.applyMatrix4(Y),_.halfHeight.applyMatrix4(Y),L++}else if(V.isPointLight){let _=Z.point[N];_.position.setFromMatrixPosition(V.matrixWorld),_.position.applyMatrix4(q),N++}else if(V.isHemisphereLight){let _=Z.hemi[M];_.direction.setFromMatrixPosition(V.matrixWorld),_.direction.transformDirection(q),M++}}}return{setup:H,setupView:X,state:Z}}function _Z(J){let Q=new hX(J),$=[],Z=[];function W(G){U.camera=G,$.length=0,Z.length=0}function K(G){$.push(G)}function Y(G){Z.push(G)}function H(){Q.setup($)}function X(G){Q.setupView($,G)}let U={lightsArray:$,shadowsArray:Z,camera:null,lights:Q,transmissionRenderTarget:{}};return{init:W,state:U,setupLights:H,setupLightsView:X,pushLight:K,pushShadow:Y}}function xX(J){let Q=new WeakMap;function $(W,K=0){let Y=Q.get(W),H;if(Y===void 0)H=new _Z(J),Q.set(W,[H]);else if(K>=Y.length)H=new _Z(J),Y.push(H);else H=Y[K];return H}function Z(){Q=new WeakMap}return{get:$,dispose:Z}}var gX=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pX=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function mX(J,Q,$){let Z=new V6,W=new cJ,K=new cJ,Y=new Z0,H=new e7({depthPacking:p$}),X=new JQ,U={},G=$.maxTextureSize,E={[i8]:P0,[P0]:i8,[l0]:l0},N=new x0({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new cJ},radius:{value:4}},vertexShader:gX,fragmentShader:pX}),R=N.clone();R.defines.HORIZONTAL_PASS=1;let L=new c0;L.setAttribute("position",new C0(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let M=new h0(L,N),q=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$7;let D=this.type;this.render=function(C,T,m){if(q.enabled===!1)return;if(q.autoUpdate===!1&&q.needsUpdate===!1)return;if(C.length===0)return;let z=J.getRenderTarget(),k=J.getActiveCubeFace(),P=J.getActiveMipmapLevel(),d=J.state;if(d.setBlending(U8),d.buffers.depth.getReversed()===!0)d.buffers.color.setClear(0,0,0,0);else d.buffers.color.setClear(1,1,1,1);d.buffers.depth.setTest(!0),d.setScissorTest(!1);let c=D!==d0&&this.type===d0,p=D===d0&&this.type!==d0;for(let o=0,l=C.length;o<l;o++){let r=C[o],x=r.shadow;if(x===void 0){console.warn("THREE.WebGLShadowMap:",r,"has no shadow.");continue}if(x.autoUpdate===!1&&x.needsUpdate===!1)continue;W.copy(x.mapSize);let KJ=x.getFrameExtents();if(W.multiply(KJ),K.copy(x.mapSize),W.x>G||W.y>G){if(W.x>G)K.x=Math.floor(G/KJ.x),W.x=K.x*KJ.x,x.mapSize.x=K.x;if(W.y>G)K.y=Math.floor(G/KJ.y),W.y=K.y*KJ.y,x.mapSize.y=K.y}if(x.map===null||c===!0||p===!0){let PJ=this.type!==d0?{minFilter:r8,magFilter:r8}:{};if(x.map!==null)x.map.dispose();x.map=new $8(W.x,W.y,PJ),x.map.texture.name=r.name+".shadowMap",x.camera.updateProjectionMatrix()}J.setRenderTarget(x.map),J.clear();let GJ=x.getViewportCount();for(let PJ=0;PJ<GJ;PJ++){let xJ=x.getViewport(PJ);Y.set(K.x*xJ.x,K.y*xJ.y,K.x*xJ.z,K.y*xJ.w),d.viewport(Y),x.updateMatrices(r,PJ),Z=x.getFrustum(),_(T,m,x.camera,r,this.type)}if(x.isPointLightShadow!==!0&&this.type===d0)A(x,m);x.needsUpdate=!1}D=this.type,q.needsUpdate=!1,J.setRenderTarget(z,k,P)};function A(C,T){let m=Q.update(M);if(N.defines.VSM_SAMPLES!==C.blurSamples)N.defines.VSM_SAMPLES=C.blurSamples,R.defines.VSM_SAMPLES=C.blurSamples,N.needsUpdate=!0,R.needsUpdate=!0;if(C.mapPass===null)C.mapPass=new $8(W.x,W.y);N.uniforms.shadow_pass.value=C.map.texture,N.uniforms.resolution.value=C.mapSize,N.uniforms.radius.value=C.radius,J.setRenderTarget(C.mapPass),J.clear(),J.renderBufferDirect(T,null,m,N,M,null),R.uniforms.shadow_pass.value=C.mapPass.texture,R.uniforms.resolution.value=C.mapSize,R.uniforms.radius.value=C.radius,J.setRenderTarget(C.map),J.clear(),J.renderBufferDirect(T,null,m,R,M,null)}function V(C,T,m,z){let k=null,P=m.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(P!==void 0)k=P;else if(k=m.isPointLight===!0?X:H,J.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let d=k.uuid,c=T.uuid,p=U[d];if(p===void 0)p={},U[d]=p;let o=p[c];if(o===void 0)o=k.clone(),p[c]=o,T.addEventListener("dispose",v);k=o}if(k.visible=T.visible,k.wireframe=T.wireframe,z===d0)k.side=T.shadowSide!==null?T.shadowSide:T.side;else k.side=T.shadowSide!==null?T.shadowSide:E[T.side];if(k.alphaMap=T.alphaMap,k.alphaTest=T.alphaToCoverage===!0?0.5:T.alphaTest,k.map=T.map,k.clipShadows=T.clipShadows,k.clippingPlanes=T.clippingPlanes,k.clipIntersection=T.clipIntersection,k.displacementMap=T.displacementMap,k.displacementScale=T.displacementScale,k.displacementBias=T.displacementBias,k.wireframeLinewidth=T.wireframeLinewidth,k.linewidth=T.linewidth,m.isPointLight===!0&&k.isMeshDistanceMaterial===!0){let d=J.properties.get(k);d.light=m}return k}function _(C,T,m,z,k){if(C.visible===!1)return;if(C.layers.test(T.layers)&&(C.isMesh||C.isLine||C.isPoints)){if((C.castShadow||C.receiveShadow&&k===d0)&&(!C.frustumCulled||Z.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(m.matrixWorldInverse,C.matrixWorld);let c=Q.update(C),p=C.material;if(Array.isArray(p)){let o=c.groups;for(let l=0,r=o.length;l<r;l++){let x=o[l],KJ=p[x.materialIndex];if(KJ&&KJ.visible){let GJ=V(C,KJ,z,k);C.onBeforeShadow(J,C,T,m,c,GJ,x),J.renderBufferDirect(m,null,c,GJ,C,x),C.onAfterShadow(J,C,T,m,c,GJ,x)}}}else if(p.visible){let o=V(C,p,z,k);C.onBeforeShadow(J,C,T,m,c,o,null),J.renderBufferDirect(m,null,c,o,C,null),C.onAfterShadow(J,C,T,m,c,o,null)}}}let d=C.children;for(let c=0,p=d.length;c<p;c++)_(d[c],T,m,z,k)}function v(C){C.target.removeEventListener("dispose",v);for(let m in U){let z=U[m],k=C.target.uuid;if(k in z)z[k].dispose(),delete z[k]}}}var dX={[t9]:e9,[J6]:Z6,[Q6]:W6,[O9]:$6,[e9]:t9,[Z6]:J6,[W6]:Q6,[$6]:O9};function lX(J,Q){function $(){let w=!1,HJ=new Z0,$J=null,qJ=new Z0(0,0,0,0);return{setMask:function(a){if($J!==a&&!w)J.colorMask(a,a,a,a),$J=a},setLocked:function(a){w=a},setClear:function(a,s,OJ,jJ,iJ){if(iJ===!0)a*=jJ,s*=jJ,OJ*=jJ;if(HJ.set(a,s,OJ,jJ),qJ.equals(HJ)===!1)J.clearColor(a,s,OJ,jJ),qJ.copy(HJ)},reset:function(){w=!1,$J=null,qJ.set(-1,0,0,0)}}}function Z(){let w=!1,HJ=!1,$J=null,qJ=null,a=null;return{setReversed:function(s){if(HJ!==s){let OJ=Q.get("EXT_clip_control");if(s)OJ.clipControlEXT(OJ.LOWER_LEFT_EXT,OJ.ZERO_TO_ONE_EXT);else OJ.clipControlEXT(OJ.LOWER_LEFT_EXT,OJ.NEGATIVE_ONE_TO_ONE_EXT);HJ=s;let jJ=a;a=null,this.setClear(jJ)}},getReversed:function(){return HJ},setTest:function(s){if(s)QJ(J.DEPTH_TEST);else MJ(J.DEPTH_TEST)},setMask:function(s){if($J!==s&&!w)J.depthMask(s),$J=s},setFunc:function(s){if(HJ)s=dX[s];if(qJ!==s){switch(s){case t9:J.depthFunc(J.NEVER);break;case e9:J.depthFunc(J.ALWAYS);break;case J6:J.depthFunc(J.LESS);break;case O9:J.depthFunc(J.LEQUAL);break;case Q6:J.depthFunc(J.EQUAL);break;case $6:J.depthFunc(J.GEQUAL);break;case Z6:J.depthFunc(J.GREATER);break;case W6:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}qJ=s}},setLocked:function(s){w=s},setClear:function(s){if(a!==s){if(HJ)s=1-s;J.clearDepth(s),a=s}},reset:function(){w=!1,$J=null,qJ=null,a=null,HJ=!1}}}function W(){let w=!1,HJ=null,$J=null,qJ=null,a=null,s=null,OJ=null,jJ=null,iJ=null;return{setTest:function(nJ){if(!w)if(nJ)QJ(J.STENCIL_TEST);else MJ(J.STENCIL_TEST)},setMask:function(nJ){if(HJ!==nJ&&!w)J.stencilMask(nJ),HJ=nJ},setFunc:function(nJ,g0,p0){if($J!==nJ||qJ!==g0||a!==p0)J.stencilFunc(nJ,g0,p0),$J=nJ,qJ=g0,a=p0},setOp:function(nJ,g0,p0){if(s!==nJ||OJ!==g0||jJ!==p0)J.stencilOp(nJ,g0,p0),s=nJ,OJ=g0,jJ=p0},setLocked:function(nJ){w=nJ},setClear:function(nJ){if(iJ!==nJ)J.clearStencil(nJ),iJ=nJ},reset:function(){w=!1,HJ=null,$J=null,qJ=null,a=null,s=null,OJ=null,jJ=null,iJ=null}}}let K=new $,Y=new Z,H=new W,X=new WeakMap,U=new WeakMap,G={},E={},N=new WeakMap,R=[],L=null,M=!1,q=null,D=null,A=null,V=null,_=null,v=null,C=null,T=new lJ(0,0,0),m=0,z=!1,k=null,P=null,d=null,c=null,p=null,o=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),l=!1,r=0,x=J.getParameter(J.VERSION);if(x.indexOf("WebGL")!==-1)r=parseFloat(/^WebGL (\d)/.exec(x)[1]),l=r>=1;else if(x.indexOf("OpenGL ES")!==-1)r=parseFloat(/^OpenGL ES (\d)/.exec(x)[1]),l=r>=2;let KJ=null,GJ={},PJ=J.getParameter(J.SCISSOR_BOX),xJ=J.getParameter(J.VIEWPORT),W0=new Z0().fromArray(PJ),mJ=new Z0().fromArray(xJ);function n(w,HJ,$J,qJ){let a=new Uint8Array(4),s=J.createTexture();J.bindTexture(w,s),J.texParameteri(w,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(w,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let OJ=0;OJ<$J;OJ++)if(w===J.TEXTURE_3D||w===J.TEXTURE_2D_ARRAY)J.texImage3D(HJ,0,J.RGBA,1,1,qJ,0,J.RGBA,J.UNSIGNED_BYTE,a);else J.texImage2D(HJ+OJ,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,a);return s}let WJ={};WJ[J.TEXTURE_2D]=n(J.TEXTURE_2D,J.TEXTURE_2D,1),WJ[J.TEXTURE_CUBE_MAP]=n(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),WJ[J.TEXTURE_2D_ARRAY]=n(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),WJ[J.TEXTURE_3D]=n(J.TEXTURE_3D,J.TEXTURE_3D,1,1),K.setClear(0,0,0,1),Y.setClear(1),H.setClear(0),QJ(J.DEPTH_TEST),Y.setFunc(O9),RJ(!1),eJ(Q7),QJ(J.CULL_FACE),yJ(U8);function QJ(w){if(G[w]!==!0)J.enable(w),G[w]=!0}function MJ(w){if(G[w]!==!1)J.disable(w),G[w]=!1}function TJ(w,HJ){if(E[w]!==HJ){if(J.bindFramebuffer(w,HJ),E[w]=HJ,w===J.DRAW_FRAMEBUFFER)E[J.FRAMEBUFFER]=HJ;if(w===J.FRAMEBUFFER)E[J.DRAW_FRAMEBUFFER]=HJ;return!0}return!1}function SJ(w,HJ){let $J=R,qJ=!1;if(w){if($J=N.get(HJ),$J===void 0)$J=[],N.set(HJ,$J);let a=w.textures;if($J.length!==a.length||$J[0]!==J.COLOR_ATTACHMENT0){for(let s=0,OJ=a.length;s<OJ;s++)$J[s]=J.COLOR_ATTACHMENT0+s;$J.length=a.length,qJ=!0}}else if($J[0]!==J.BACK)$J[0]=J.BACK,qJ=!0;if(qJ)J.drawBuffers($J)}function G0(w){if(L!==w)return J.useProgram(w),L=w,!0;return!1}let I={[o8]:J.FUNC_ADD,[eQ]:J.FUNC_SUBTRACT,[J$]:J.FUNC_REVERSE_SUBTRACT};I[Q$]=J.MIN,I[$$]=J.MAX;let tJ={[Z$]:J.ZERO,[W$]:J.ONE,[K$]:J.SRC_COLOR,[Y$]:J.SRC_ALPHA,[q$]:J.SRC_ALPHA_SATURATE,[E$]:J.DST_COLOR,[U$]:J.DST_ALPHA,[H$]:J.ONE_MINUS_SRC_COLOR,[X$]:J.ONE_MINUS_SRC_ALPHA,[N$]:J.ONE_MINUS_DST_COLOR,[G$]:J.ONE_MINUS_DST_ALPHA,[D$]:J.CONSTANT_COLOR,[O$]:J.ONE_MINUS_CONSTANT_COLOR,[R$]:J.CONSTANT_ALPHA,[F$]:J.ONE_MINUS_CONSTANT_ALPHA};function yJ(w,HJ,$J,qJ,a,s,OJ,jJ,iJ,nJ){if(w===U8){if(M===!0)MJ(J.BLEND),M=!1;return}if(M===!1)QJ(J.BLEND),M=!0;if(w!==tQ){if(w!==q||nJ!==z){if(D!==o8||_!==o8)J.blendEquation(J.FUNC_ADD),D=o8,_=o8;if(nJ)switch(w){case D9:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case r9:J.blendFunc(J.ONE,J.ONE);break;case Z7:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case W7:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",w);break}else switch(w){case D9:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case r9:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case Z7:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case W7:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",w);break}A=null,V=null,v=null,C=null,T.set(0,0,0),m=0,q=w,z=nJ}return}if(a=a||HJ,s=s||$J,OJ=OJ||qJ,HJ!==D||a!==_)J.blendEquationSeparate(I[HJ],I[a]),D=HJ,_=a;if($J!==A||qJ!==V||s!==v||OJ!==C)J.blendFuncSeparate(tJ[$J],tJ[qJ],tJ[s],tJ[OJ]),A=$J,V=qJ,v=s,C=OJ;if(jJ.equals(T)===!1||iJ!==m)J.blendColor(jJ.r,jJ.g,jJ.b,iJ),T.copy(jJ),m=iJ;q=w,z=!1}function AJ(w,HJ){w.side===l0?MJ(J.CULL_FACE):QJ(J.CULL_FACE);let $J=w.side===P0;if(HJ)$J=!$J;RJ($J),w.blending===D9&&w.transparent===!1?yJ(U8):yJ(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),Y.setFunc(w.depthFunc),Y.setTest(w.depthTest),Y.setMask(w.depthWrite),K.setMask(w.colorWrite);let qJ=w.stencilWrite;if(H.setTest(qJ),qJ)H.setMask(w.stencilWriteMask),H.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),H.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass);IJ(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?QJ(J.SAMPLE_ALPHA_TO_COVERAGE):MJ(J.SAMPLE_ALPHA_TO_COVERAGE)}function RJ(w){if(k!==w){if(w)J.frontFace(J.CW);else J.frontFace(J.CCW);k=w}}function eJ(w){if(w!==oQ){if(QJ(J.CULL_FACE),w!==P)if(w===Q7)J.cullFace(J.BACK);else if(w===aQ)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else MJ(J.CULL_FACE);P=w}function VJ(w){if(w!==d){if(l)J.lineWidth(w);d=w}}function IJ(w,HJ,$J){if(w){if(QJ(J.POLYGON_OFFSET_FILL),c!==HJ||p!==$J)J.polygonOffset(HJ,$J),c=HJ,p=$J}else MJ(J.POLYGON_OFFSET_FILL)}function q0(w){if(w)QJ(J.SCISSOR_TEST);else MJ(J.SCISSOR_TEST)}function E0(w){if(w===void 0)w=J.TEXTURE0+o-1;if(KJ!==w)J.activeTexture(w),KJ=w}function K0(w,HJ,$J){if($J===void 0)if(KJ===null)$J=J.TEXTURE0+o-1;else $J=KJ;let qJ=GJ[$J];if(qJ===void 0)qJ={type:void 0,texture:void 0},GJ[$J]=qJ;if(qJ.type!==w||qJ.texture!==HJ){if(KJ!==$J)J.activeTexture($J),KJ=$J;J.bindTexture(w,HJ||WJ[w]),qJ.type=w,qJ.texture=HJ}}function B(){let w=GJ[KJ];if(w!==void 0&&w.type!==void 0)J.bindTexture(w.type,null),w.type=void 0,w.texture=void 0}function O(){try{J.compressedTexImage2D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function y(){try{J.compressedTexImage3D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function u(){try{J.texSubImage2D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function i(){try{J.texSubImage3D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function g(){try{J.compressedTexSubImage2D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function NJ(){try{J.compressedTexSubImage3D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function JJ(){try{J.texStorage2D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function FJ(){try{J.texStorage3D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function wJ(){try{J.texImage2D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function e(){try{J.texImage3D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function XJ(w){if(W0.equals(w)===!1)J.scissor(w.x,w.y,w.z,w.w),W0.copy(w)}function kJ(w){if(mJ.equals(w)===!1)J.viewport(w.x,w.y,w.z,w.w),mJ.copy(w)}function LJ(w,HJ){let $J=U.get(HJ);if($J===void 0)$J=new WeakMap,U.set(HJ,$J);let qJ=$J.get(w);if(qJ===void 0)qJ=J.getUniformBlockIndex(HJ,w.name),$J.set(w,qJ)}function UJ(w,HJ){let qJ=U.get(HJ).get(w);if(X.get(HJ)!==qJ)J.uniformBlockBinding(HJ,qJ,w.__bindingPointIndex),X.set(HJ,qJ)}function bJ(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),Y.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),G={},KJ=null,GJ={},E={},N=new WeakMap,R=[],L=null,M=!1,q=null,D=null,A=null,V=null,_=null,v=null,C=null,T=new lJ(0,0,0),m=0,z=!1,k=null,P=null,d=null,c=null,p=null,W0.set(0,0,J.canvas.width,J.canvas.height),mJ.set(0,0,J.canvas.width,J.canvas.height),K.reset(),Y.reset(),H.reset()}return{buffers:{color:K,depth:Y,stencil:H},enable:QJ,disable:MJ,bindFramebuffer:TJ,drawBuffers:SJ,useProgram:G0,setBlending:yJ,setMaterial:AJ,setFlipSided:RJ,setCullFace:eJ,setLineWidth:VJ,setPolygonOffset:IJ,setScissorTest:q0,activeTexture:E0,bindTexture:K0,unbindTexture:B,compressedTexImage2D:O,compressedTexImage3D:y,texImage2D:wJ,texImage3D:e,updateUBOMapping:LJ,uniformBlockBinding:UJ,texStorage2D:JJ,texStorage3D:FJ,texSubImage2D:u,texSubImage3D:i,compressedTexSubImage2D:g,compressedTexSubImage3D:NJ,scissor:XJ,viewport:kJ,reset:bJ}}function uX(J,Q,$,Z,W,K,Y){let H=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,X=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),U=new cJ,G=new WeakMap,E,N=new WeakMap,R=!1;try{R=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(B){}function L(B,O){return R?new OffscreenCanvas(B,O):q9("canvas")}function M(B,O,y){let u=1,i=K0(B);if(i.width>y||i.height>y)u=y/Math.max(i.width,i.height);if(u<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let g=Math.floor(u*i.width),NJ=Math.floor(u*i.height);if(E===void 0)E=L(g,NJ);let JJ=O?L(g,NJ):E;return JJ.width=g,JJ.height=NJ,JJ.getContext("2d").drawImage(B,0,0,g,NJ),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+i.width+"x"+i.height+") to ("+g+"x"+NJ+")."),JJ}else{if("data"in B)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+i.width+"x"+i.height+").");return B}return B}function q(B){return B.generateMipmaps}function D(B){J.generateMipmap(B)}function A(B){if(B.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(B.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function V(B,O,y,u,i=!1){if(B!==null){if(J[B]!==void 0)return J[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let g=O;if(O===J.RED){if(y===J.FLOAT)g=J.R32F;if(y===J.HALF_FLOAT)g=J.R16F;if(y===J.UNSIGNED_BYTE)g=J.R8}if(O===J.RED_INTEGER){if(y===J.UNSIGNED_BYTE)g=J.R8UI;if(y===J.UNSIGNED_SHORT)g=J.R16UI;if(y===J.UNSIGNED_INT)g=J.R32UI;if(y===J.BYTE)g=J.R8I;if(y===J.SHORT)g=J.R16I;if(y===J.INT)g=J.R32I}if(O===J.RG){if(y===J.FLOAT)g=J.RG32F;if(y===J.HALF_FLOAT)g=J.RG16F;if(y===J.UNSIGNED_BYTE)g=J.RG8}if(O===J.RG_INTEGER){if(y===J.UNSIGNED_BYTE)g=J.RG8UI;if(y===J.UNSIGNED_SHORT)g=J.RG16UI;if(y===J.UNSIGNED_INT)g=J.RG32UI;if(y===J.BYTE)g=J.RG8I;if(y===J.SHORT)g=J.RG16I;if(y===J.INT)g=J.RG32I}if(O===J.RGB_INTEGER){if(y===J.UNSIGNED_BYTE)g=J.RGB8UI;if(y===J.UNSIGNED_SHORT)g=J.RGB16UI;if(y===J.UNSIGNED_INT)g=J.RGB32UI;if(y===J.BYTE)g=J.RGB8I;if(y===J.SHORT)g=J.RGB16I;if(y===J.INT)g=J.RGB32I}if(O===J.RGBA_INTEGER){if(y===J.UNSIGNED_BYTE)g=J.RGBA8UI;if(y===J.UNSIGNED_SHORT)g=J.RGBA16UI;if(y===J.UNSIGNED_INT)g=J.RGBA32UI;if(y===J.BYTE)g=J.RGBA8I;if(y===J.SHORT)g=J.RGBA16I;if(y===J.INT)g=J.RGBA32I}if(O===J.RGB){if(y===J.UNSIGNED_INT_5_9_9_9_REV)g=J.RGB9_E5;if(y===J.UNSIGNED_INT_10F_11F_11F_REV)g=J.R11F_G11F_B10F}if(O===J.RGBA){let NJ=i?g7:pJ.getTransfer(u);if(y===J.FLOAT)g=J.RGBA32F;if(y===J.HALF_FLOAT)g=J.RGBA16F;if(y===J.UNSIGNED_BYTE)g=NJ===aJ?J.SRGB8_ALPHA8:J.RGBA8;if(y===J.UNSIGNED_SHORT_4_4_4_4)g=J.RGBA4;if(y===J.UNSIGNED_SHORT_5_5_5_1)g=J.RGB5_A1}if(g===J.R16F||g===J.R32F||g===J.RG16F||g===J.RG32F||g===J.RGBA16F||g===J.RGBA32F)Q.get("EXT_color_buffer_float");return g}function _(B,O){let y;if(B){if(O===null||O===e8||O===J9)y=J.DEPTH24_STENCIL8;else if(O===E8)y=J.DEPTH32F_STENCIL8;else if(O===M9)y=J.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(O===null||O===e8||O===J9)y=J.DEPTH_COMPONENT24;else if(O===E8)y=J.DEPTH_COMPONENT32F;else if(O===M9)y=J.DEPTH_COMPONENT16;return y}function v(B,O){if(q(B)===!0||B.isFramebufferTexture&&B.minFilter!==r8&&B.minFilter!==V8)return Math.log2(Math.max(O.width,O.height))+1;else if(B.mipmaps!==void 0&&B.mipmaps.length>0)return B.mipmaps.length;else if(B.isCompressedTexture&&Array.isArray(B.image))return O.mipmaps.length;else return 1}function C(B){let O=B.target;if(O.removeEventListener("dispose",C),m(O),O.isVideoTexture)G.delete(O)}function T(B){let O=B.target;O.removeEventListener("dispose",T),k(O)}function m(B){let O=Z.get(B);if(O.__webglInit===void 0)return;let y=B.source,u=N.get(y);if(u){let i=u[O.__cacheKey];if(i.usedTimes--,i.usedTimes===0)z(B);if(Object.keys(u).length===0)N.delete(y)}Z.remove(B)}function z(B){let O=Z.get(B);J.deleteTexture(O.__webglTexture);let y=B.source,u=N.get(y);delete u[O.__cacheKey],Y.memory.textures--}function k(B){let O=Z.get(B);if(B.depthTexture)B.depthTexture.dispose(),Z.remove(B.depthTexture);if(B.isWebGLCubeRenderTarget)for(let u=0;u<6;u++){if(Array.isArray(O.__webglFramebuffer[u]))for(let i=0;i<O.__webglFramebuffer[u].length;i++)J.deleteFramebuffer(O.__webglFramebuffer[u][i]);else J.deleteFramebuffer(O.__webglFramebuffer[u]);if(O.__webglDepthbuffer)J.deleteRenderbuffer(O.__webglDepthbuffer[u])}else{if(Array.isArray(O.__webglFramebuffer))for(let u=0;u<O.__webglFramebuffer.length;u++)J.deleteFramebuffer(O.__webglFramebuffer[u]);else J.deleteFramebuffer(O.__webglFramebuffer);if(O.__webglDepthbuffer)J.deleteRenderbuffer(O.__webglDepthbuffer);if(O.__webglMultisampledFramebuffer)J.deleteFramebuffer(O.__webglMultisampledFramebuffer);if(O.__webglColorRenderbuffer){for(let u=0;u<O.__webglColorRenderbuffer.length;u++)if(O.__webglColorRenderbuffer[u])J.deleteRenderbuffer(O.__webglColorRenderbuffer[u])}if(O.__webglDepthRenderbuffer)J.deleteRenderbuffer(O.__webglDepthRenderbuffer)}let y=B.textures;for(let u=0,i=y.length;u<i;u++){let g=Z.get(y[u]);if(g.__webglTexture)J.deleteTexture(g.__webglTexture),Y.memory.textures--;Z.remove(y[u])}Z.remove(B)}let P=0;function d(){P=0}function c(){let B=P;if(B>=W.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+W.maxTextures);return P+=1,B}function p(B){let O=[];return O.push(B.wrapS),O.push(B.wrapT),O.push(B.wrapR||0),O.push(B.magFilter),O.push(B.minFilter),O.push(B.anisotropy),O.push(B.internalFormat),O.push(B.format),O.push(B.type),O.push(B.generateMipmaps),O.push(B.premultiplyAlpha),O.push(B.flipY),O.push(B.unpackAlignment),O.push(B.colorSpace),O.join()}function o(B,O){let y=Z.get(B);if(B.isVideoTexture)q0(B);if(B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&y.__version!==B.version){let u=B.image;if(u===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(u.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{WJ(y,B,O);return}}else if(B.isExternalTexture)y.__webglTexture=B.sourceTexture?B.sourceTexture:null;$.bindTexture(J.TEXTURE_2D,y.__webglTexture,J.TEXTURE0+O)}function l(B,O){let y=Z.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&y.__version!==B.version){WJ(y,B,O);return}$.bindTexture(J.TEXTURE_2D_ARRAY,y.__webglTexture,J.TEXTURE0+O)}function r(B,O){let y=Z.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&y.__version!==B.version){WJ(y,B,O);return}$.bindTexture(J.TEXTURE_3D,y.__webglTexture,J.TEXTURE0+O)}function x(B,O){let y=Z.get(B);if(B.version>0&&y.__version!==B.version){QJ(y,B,O);return}$.bindTexture(J.TEXTURE_CUBE_MAP,y.__webglTexture,J.TEXTURE0+O)}let KJ={[P$]:J.REPEAT,[A$]:J.CLAMP_TO_EDGE,[T$]:J.MIRRORED_REPEAT},GJ={[r8]:J.NEAREST,[S$]:J.NEAREST_MIPMAP_NEAREST,[F9]:J.NEAREST_MIPMAP_LINEAR,[V8]:J.LINEAR,[Y6]:J.LINEAR_MIPMAP_NEAREST,[t8]:J.LINEAR_MIPMAP_LINEAR},PJ={[u$]:J.NEVER,[a$]:J.ALWAYS,[c$]:J.LESS,[p7]:J.LEQUAL,[n$]:J.EQUAL,[o$]:J.GEQUAL,[s$]:J.GREATER,[i$]:J.NOTEQUAL};function xJ(B,O){if(O.type===E8&&Q.has("OES_texture_float_linear")===!1&&(O.magFilter===V8||O.magFilter===Y6||O.magFilter===F9||O.magFilter===t8||O.minFilter===V8||O.minFilter===Y6||O.minFilter===F9||O.minFilter===t8))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(B,J.TEXTURE_WRAP_S,KJ[O.wrapS]),J.texParameteri(B,J.TEXTURE_WRAP_T,KJ[O.wrapT]),B===J.TEXTURE_3D||B===J.TEXTURE_2D_ARRAY)J.texParameteri(B,J.TEXTURE_WRAP_R,KJ[O.wrapR]);if(J.texParameteri(B,J.TEXTURE_MAG_FILTER,GJ[O.magFilter]),J.texParameteri(B,J.TEXTURE_MIN_FILTER,GJ[O.minFilter]),O.compareFunction)J.texParameteri(B,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(B,J.TEXTURE_COMPARE_FUNC,PJ[O.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(O.magFilter===r8)return;if(O.minFilter!==F9&&O.minFilter!==t8)return;if(O.type===E8&&Q.has("OES_texture_float_linear")===!1)return;if(O.anisotropy>1||Z.get(O).__currentAnisotropy){let y=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(B,y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(O.anisotropy,W.getMaxAnisotropy())),Z.get(O).__currentAnisotropy=O.anisotropy}}}function W0(B,O){let y=!1;if(B.__webglInit===void 0)B.__webglInit=!0,O.addEventListener("dispose",C);let u=O.source,i=N.get(u);if(i===void 0)i={},N.set(u,i);let g=p(O);if(g!==B.__cacheKey){if(i[g]===void 0)i[g]={texture:J.createTexture(),usedTimes:0},Y.memory.textures++,y=!0;i[g].usedTimes++;let NJ=i[B.__cacheKey];if(NJ!==void 0){if(i[B.__cacheKey].usedTimes--,NJ.usedTimes===0)z(O)}B.__cacheKey=g,B.__webglTexture=i[g].texture}return y}function mJ(B,O,y){return Math.floor(Math.floor(B/y)/O)}function n(B,O,y,u){let g=B.updateRanges;if(g.length===0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,O.width,O.height,y,u,O.data);else{g.sort((e,XJ)=>e.start-XJ.start);let NJ=0;for(let e=1;e<g.length;e++){let XJ=g[NJ],kJ=g[e],LJ=XJ.start+XJ.count,UJ=mJ(kJ.start,O.width,4),bJ=mJ(XJ.start,O.width,4);if(kJ.start<=LJ+1&&UJ===bJ&&mJ(kJ.start+kJ.count-1,O.width,4)===UJ)XJ.count=Math.max(XJ.count,kJ.start+kJ.count-XJ.start);else++NJ,g[NJ]=kJ}g.length=NJ+1;let JJ=J.getParameter(J.UNPACK_ROW_LENGTH),FJ=J.getParameter(J.UNPACK_SKIP_PIXELS),wJ=J.getParameter(J.UNPACK_SKIP_ROWS);J.pixelStorei(J.UNPACK_ROW_LENGTH,O.width);for(let e=0,XJ=g.length;e<XJ;e++){let kJ=g[e],LJ=Math.floor(kJ.start/4),UJ=Math.ceil(kJ.count/4),bJ=LJ%O.width,w=Math.floor(LJ/O.width),HJ=UJ,$J=1;J.pixelStorei(J.UNPACK_SKIP_PIXELS,bJ),J.pixelStorei(J.UNPACK_SKIP_ROWS,w),$.texSubImage2D(J.TEXTURE_2D,0,bJ,w,HJ,1,y,u,O.data)}B.clearUpdateRanges(),J.pixelStorei(J.UNPACK_ROW_LENGTH,JJ),J.pixelStorei(J.UNPACK_SKIP_PIXELS,FJ),J.pixelStorei(J.UNPACK_SKIP_ROWS,wJ)}}function WJ(B,O,y){let u=J.TEXTURE_2D;if(O.isDataArrayTexture||O.isCompressedArrayTexture)u=J.TEXTURE_2D_ARRAY;if(O.isData3DTexture)u=J.TEXTURE_3D;let i=W0(B,O),g=O.source;$.bindTexture(u,B.__webglTexture,J.TEXTURE0+y);let NJ=Z.get(g);if(g.version!==NJ.__version||i===!0){$.activeTexture(J.TEXTURE0+y);let JJ=pJ.getPrimaries(pJ.workingColorSpace),FJ=O.colorSpace===z8?null:pJ.getPrimaries(O.colorSpace),wJ=O.colorSpace===z8||JJ===FJ?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,O.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,O.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,wJ);let e=M(O.image,!1,W.maxTextureSize);e=E0(O,e);let XJ=K.convert(O.format,O.colorSpace),kJ=K.convert(O.type),LJ=V(O.internalFormat,XJ,kJ,O.colorSpace,O.isVideoTexture);xJ(u,O);let UJ,bJ=O.mipmaps,w=O.isVideoTexture!==!0,HJ=NJ.__version===void 0||i===!0,$J=g.dataReady,qJ=v(O,e);if(O.isDepthTexture){if(LJ=_(O.format===L9,O.type),HJ)if(w)$.texStorage2D(J.TEXTURE_2D,1,LJ,e.width,e.height);else $.texImage2D(J.TEXTURE_2D,0,LJ,e.width,e.height,0,XJ,kJ,null)}else if(O.isDataTexture)if(bJ.length>0){if(w&&HJ)$.texStorage2D(J.TEXTURE_2D,qJ,LJ,bJ[0].width,bJ[0].height);for(let a=0,s=bJ.length;a<s;a++)if(UJ=bJ[a],w){if($J)$.texSubImage2D(J.TEXTURE_2D,a,0,0,UJ.width,UJ.height,XJ,kJ,UJ.data)}else $.texImage2D(J.TEXTURE_2D,a,LJ,UJ.width,UJ.height,0,XJ,kJ,UJ.data);O.generateMipmaps=!1}else if(w){if(HJ)$.texStorage2D(J.TEXTURE_2D,qJ,LJ,e.width,e.height);if($J)n(O,e,XJ,kJ)}else $.texImage2D(J.TEXTURE_2D,0,LJ,e.width,e.height,0,XJ,kJ,e.data);else if(O.isCompressedTexture)if(O.isCompressedArrayTexture){if(w&&HJ)$.texStorage3D(J.TEXTURE_2D_ARRAY,qJ,LJ,bJ[0].width,bJ[0].height,e.depth);for(let a=0,s=bJ.length;a<s;a++)if(UJ=bJ[a],O.format!==u0)if(XJ!==null)if(w){if($J)if(O.layerUpdates.size>0){let OJ=DQ(UJ.width,UJ.height,O.format,O.type);for(let jJ of O.layerUpdates){let iJ=UJ.data.subarray(jJ*OJ/UJ.data.BYTES_PER_ELEMENT,(jJ+1)*OJ/UJ.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,a,0,0,jJ,UJ.width,UJ.height,1,XJ,iJ)}O.clearLayerUpdates()}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,a,0,0,0,UJ.width,UJ.height,e.depth,XJ,UJ.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,a,LJ,UJ.width,UJ.height,e.depth,0,UJ.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(w){if($J)$.texSubImage3D(J.TEXTURE_2D_ARRAY,a,0,0,0,UJ.width,UJ.height,e.depth,XJ,kJ,UJ.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,a,LJ,UJ.width,UJ.height,e.depth,0,XJ,kJ,UJ.data)}else{if(w&&HJ)$.texStorage2D(J.TEXTURE_2D,qJ,LJ,bJ[0].width,bJ[0].height);for(let a=0,s=bJ.length;a<s;a++)if(UJ=bJ[a],O.format!==u0)if(XJ!==null)if(w){if($J)$.compressedTexSubImage2D(J.TEXTURE_2D,a,0,0,UJ.width,UJ.height,XJ,UJ.data)}else $.compressedTexImage2D(J.TEXTURE_2D,a,LJ,UJ.width,UJ.height,0,UJ.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(w){if($J)$.texSubImage2D(J.TEXTURE_2D,a,0,0,UJ.width,UJ.height,XJ,kJ,UJ.data)}else $.texImage2D(J.TEXTURE_2D,a,LJ,UJ.width,UJ.height,0,XJ,kJ,UJ.data)}else if(O.isDataArrayTexture)if(w){if(HJ)$.texStorage3D(J.TEXTURE_2D_ARRAY,qJ,LJ,e.width,e.height,e.depth);if($J)if(O.layerUpdates.size>0){let a=DQ(e.width,e.height,O.format,O.type);for(let s of O.layerUpdates){let OJ=e.data.subarray(s*a/e.data.BYTES_PER_ELEMENT,(s+1)*a/e.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,s,e.width,e.height,1,XJ,kJ,OJ)}O.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,XJ,kJ,e.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,LJ,e.width,e.height,e.depth,0,XJ,kJ,e.data);else if(O.isData3DTexture)if(w){if(HJ)$.texStorage3D(J.TEXTURE_3D,qJ,LJ,e.width,e.height,e.depth);if($J)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,XJ,kJ,e.data)}else $.texImage3D(J.TEXTURE_3D,0,LJ,e.width,e.height,e.depth,0,XJ,kJ,e.data);else if(O.isFramebufferTexture){if(HJ)if(w)$.texStorage2D(J.TEXTURE_2D,qJ,LJ,e.width,e.height);else{let{width:a,height:s}=e;for(let OJ=0;OJ<qJ;OJ++)$.texImage2D(J.TEXTURE_2D,OJ,LJ,a,s,0,XJ,kJ,null),a>>=1,s>>=1}}else if(bJ.length>0){if(w&&HJ){let a=K0(bJ[0]);$.texStorage2D(J.TEXTURE_2D,qJ,LJ,a.width,a.height)}for(let a=0,s=bJ.length;a<s;a++)if(UJ=bJ[a],w){if($J)$.texSubImage2D(J.TEXTURE_2D,a,0,0,XJ,kJ,UJ)}else $.texImage2D(J.TEXTURE_2D,a,LJ,XJ,kJ,UJ);O.generateMipmaps=!1}else if(w){if(HJ){let a=K0(e);$.texStorage2D(J.TEXTURE_2D,qJ,LJ,a.width,a.height)}if($J)$.texSubImage2D(J.TEXTURE_2D,0,0,0,XJ,kJ,e)}else $.texImage2D(J.TEXTURE_2D,0,LJ,XJ,kJ,e);if(q(O))D(u);if(NJ.__version=g.version,O.onUpdate)O.onUpdate(O)}B.__version=O.version}function QJ(B,O,y){if(O.image.length!==6)return;let u=W0(B,O),i=O.source;$.bindTexture(J.TEXTURE_CUBE_MAP,B.__webglTexture,J.TEXTURE0+y);let g=Z.get(i);if(i.version!==g.__version||u===!0){$.activeTexture(J.TEXTURE0+y);let NJ=pJ.getPrimaries(pJ.workingColorSpace),JJ=O.colorSpace===z8?null:pJ.getPrimaries(O.colorSpace),FJ=O.colorSpace===z8||NJ===JJ?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,O.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,O.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,FJ);let wJ=O.isCompressedTexture||O.image[0].isCompressedTexture,e=O.image[0]&&O.image[0].isDataTexture,XJ=[];for(let s=0;s<6;s++){if(!wJ&&!e)XJ[s]=M(O.image[s],!0,W.maxCubemapSize);else XJ[s]=e?O.image[s].image:O.image[s];XJ[s]=E0(O,XJ[s])}let kJ=XJ[0],LJ=K.convert(O.format,O.colorSpace),UJ=K.convert(O.type),bJ=V(O.internalFormat,LJ,UJ,O.colorSpace),w=O.isVideoTexture!==!0,HJ=g.__version===void 0||u===!0,$J=i.dataReady,qJ=v(O,kJ);xJ(J.TEXTURE_CUBE_MAP,O);let a;if(wJ){if(w&&HJ)$.texStorage2D(J.TEXTURE_CUBE_MAP,qJ,bJ,kJ.width,kJ.height);for(let s=0;s<6;s++){a=XJ[s].mipmaps;for(let OJ=0;OJ<a.length;OJ++){let jJ=a[OJ];if(O.format!==u0)if(LJ!==null)if(w){if($J)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+s,OJ,0,0,jJ.width,jJ.height,LJ,jJ.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+s,OJ,bJ,jJ.width,jJ.height,0,jJ.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(w){if($J)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+s,OJ,0,0,jJ.width,jJ.height,LJ,UJ,jJ.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+s,OJ,bJ,jJ.width,jJ.height,0,LJ,UJ,jJ.data)}}}else{if(a=O.mipmaps,w&&HJ){if(a.length>0)qJ++;let s=K0(XJ[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,qJ,bJ,s.width,s.height)}for(let s=0;s<6;s++)if(e){if(w){if($J)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+s,0,0,0,XJ[s].width,XJ[s].height,LJ,UJ,XJ[s].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+s,0,bJ,XJ[s].width,XJ[s].height,0,LJ,UJ,XJ[s].data);for(let OJ=0;OJ<a.length;OJ++){let iJ=a[OJ].image[s].image;if(w){if($J)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+s,OJ+1,0,0,iJ.width,iJ.height,LJ,UJ,iJ.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+s,OJ+1,bJ,iJ.width,iJ.height,0,LJ,UJ,iJ.data)}}else{if(w){if($J)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+s,0,0,0,LJ,UJ,XJ[s])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+s,0,bJ,LJ,UJ,XJ[s]);for(let OJ=0;OJ<a.length;OJ++){let jJ=a[OJ];if(w){if($J)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+s,OJ+1,0,0,LJ,UJ,jJ.image[s])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+s,OJ+1,bJ,LJ,UJ,jJ.image[s])}}}if(q(O))D(J.TEXTURE_CUBE_MAP);if(g.__version=i.version,O.onUpdate)O.onUpdate(O)}B.__version=O.version}function MJ(B,O,y,u,i,g){let NJ=K.convert(y.format,y.colorSpace),JJ=K.convert(y.type),FJ=V(y.internalFormat,NJ,JJ,y.colorSpace),wJ=Z.get(O),e=Z.get(y);if(e.__renderTarget=O,!wJ.__hasExternalTextures){let XJ=Math.max(1,O.width>>g),kJ=Math.max(1,O.height>>g);if(i===J.TEXTURE_3D||i===J.TEXTURE_2D_ARRAY)$.texImage3D(i,g,FJ,XJ,kJ,O.depth,0,NJ,JJ,null);else $.texImage2D(i,g,FJ,XJ,kJ,0,NJ,JJ,null)}if($.bindFramebuffer(J.FRAMEBUFFER,B),IJ(O))H.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,u,i,e.__webglTexture,0,VJ(O));else if(i===J.TEXTURE_2D||i>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,u,i,e.__webglTexture,g);$.bindFramebuffer(J.FRAMEBUFFER,null)}function TJ(B,O,y){if(J.bindRenderbuffer(J.RENDERBUFFER,B),O.depthBuffer){let u=O.depthTexture,i=u&&u.isDepthTexture?u.type:null,g=_(O.stencilBuffer,i),NJ=O.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,JJ=VJ(O);if(IJ(O))H.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,JJ,g,O.width,O.height);else if(y)J.renderbufferStorageMultisample(J.RENDERBUFFER,JJ,g,O.width,O.height);else J.renderbufferStorage(J.RENDERBUFFER,g,O.width,O.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,NJ,J.RENDERBUFFER,B)}else{let u=O.textures;for(let i=0;i<u.length;i++){let g=u[i],NJ=K.convert(g.format,g.colorSpace),JJ=K.convert(g.type),FJ=V(g.internalFormat,NJ,JJ,g.colorSpace),wJ=VJ(O);if(y&&IJ(O)===!1)J.renderbufferStorageMultisample(J.RENDERBUFFER,wJ,FJ,O.width,O.height);else if(IJ(O))H.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,wJ,FJ,O.width,O.height);else J.renderbufferStorage(J.RENDERBUFFER,FJ,O.width,O.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function SJ(B,O){if(O&&O.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if($.bindFramebuffer(J.FRAMEBUFFER,B),!(O.depthTexture&&O.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let u=Z.get(O.depthTexture);if(u.__renderTarget=O,!u.__webglTexture||O.depthTexture.image.width!==O.width||O.depthTexture.image.height!==O.height)O.depthTexture.image.width=O.width,O.depthTexture.image.height=O.height,O.depthTexture.needsUpdate=!0;o(O.depthTexture,0);let i=u.__webglTexture,g=VJ(O);if(O.depthTexture.format===X6)if(IJ(O))H.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,i,0,g);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,i,0);else if(O.depthTexture.format===L9)if(IJ(O))H.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,i,0,g);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,i,0);else throw Error("Unknown depthTexture format")}function G0(B){let O=Z.get(B),y=B.isWebGLCubeRenderTarget===!0;if(O.__boundDepthTexture!==B.depthTexture){let u=B.depthTexture;if(O.__depthDisposeCallback)O.__depthDisposeCallback();if(u){let i=()=>{delete O.__boundDepthTexture,delete O.__depthDisposeCallback,u.removeEventListener("dispose",i)};u.addEventListener("dispose",i),O.__depthDisposeCallback=i}O.__boundDepthTexture=u}if(B.depthTexture&&!O.__autoAllocateDepthBuffer){if(y)throw Error("target.depthTexture not supported in Cube render targets");let u=B.texture.mipmaps;if(u&&u.length>0)SJ(O.__webglFramebuffer[0],B);else SJ(O.__webglFramebuffer,B)}else if(y){O.__webglDepthbuffer=[];for(let u=0;u<6;u++)if($.bindFramebuffer(J.FRAMEBUFFER,O.__webglFramebuffer[u]),O.__webglDepthbuffer[u]===void 0)O.__webglDepthbuffer[u]=J.createRenderbuffer(),TJ(O.__webglDepthbuffer[u],B,!1);else{let i=B.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,g=O.__webglDepthbuffer[u];J.bindRenderbuffer(J.RENDERBUFFER,g),J.framebufferRenderbuffer(J.FRAMEBUFFER,i,J.RENDERBUFFER,g)}}else{let u=B.texture.mipmaps;if(u&&u.length>0)$.bindFramebuffer(J.FRAMEBUFFER,O.__webglFramebuffer[0]);else $.bindFramebuffer(J.FRAMEBUFFER,O.__webglFramebuffer);if(O.__webglDepthbuffer===void 0)O.__webglDepthbuffer=J.createRenderbuffer(),TJ(O.__webglDepthbuffer,B,!1);else{let i=B.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,g=O.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,g),J.framebufferRenderbuffer(J.FRAMEBUFFER,i,J.RENDERBUFFER,g)}}$.bindFramebuffer(J.FRAMEBUFFER,null)}function I(B,O,y){let u=Z.get(B);if(O!==void 0)MJ(u.__webglFramebuffer,B,B.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(y!==void 0)G0(B)}function tJ(B){let O=B.texture,y=Z.get(B),u=Z.get(O);B.addEventListener("dispose",T);let i=B.textures,g=B.isWebGLCubeRenderTarget===!0,NJ=i.length>1;if(!NJ){if(u.__webglTexture===void 0)u.__webglTexture=J.createTexture();u.__version=O.version,Y.memory.textures++}if(g){y.__webglFramebuffer=[];for(let JJ=0;JJ<6;JJ++)if(O.mipmaps&&O.mipmaps.length>0){y.__webglFramebuffer[JJ]=[];for(let FJ=0;FJ<O.mipmaps.length;FJ++)y.__webglFramebuffer[JJ][FJ]=J.createFramebuffer()}else y.__webglFramebuffer[JJ]=J.createFramebuffer()}else{if(O.mipmaps&&O.mipmaps.length>0){y.__webglFramebuffer=[];for(let JJ=0;JJ<O.mipmaps.length;JJ++)y.__webglFramebuffer[JJ]=J.createFramebuffer()}else y.__webglFramebuffer=J.createFramebuffer();if(NJ)for(let JJ=0,FJ=i.length;JJ<FJ;JJ++){let wJ=Z.get(i[JJ]);if(wJ.__webglTexture===void 0)wJ.__webglTexture=J.createTexture(),Y.memory.textures++}if(B.samples>0&&IJ(B)===!1){y.__webglMultisampledFramebuffer=J.createFramebuffer(),y.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,y.__webglMultisampledFramebuffer);for(let JJ=0;JJ<i.length;JJ++){let FJ=i[JJ];y.__webglColorRenderbuffer[JJ]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,y.__webglColorRenderbuffer[JJ]);let wJ=K.convert(FJ.format,FJ.colorSpace),e=K.convert(FJ.type),XJ=V(FJ.internalFormat,wJ,e,FJ.colorSpace,B.isXRRenderTarget===!0),kJ=VJ(B);J.renderbufferStorageMultisample(J.RENDERBUFFER,kJ,XJ,B.width,B.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+JJ,J.RENDERBUFFER,y.__webglColorRenderbuffer[JJ])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),B.depthBuffer)y.__webglDepthRenderbuffer=J.createRenderbuffer(),TJ(y.__webglDepthRenderbuffer,B,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(g){$.bindTexture(J.TEXTURE_CUBE_MAP,u.__webglTexture),xJ(J.TEXTURE_CUBE_MAP,O);for(let JJ=0;JJ<6;JJ++)if(O.mipmaps&&O.mipmaps.length>0)for(let FJ=0;FJ<O.mipmaps.length;FJ++)MJ(y.__webglFramebuffer[JJ][FJ],B,O,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+JJ,FJ);else MJ(y.__webglFramebuffer[JJ],B,O,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+JJ,0);if(q(O))D(J.TEXTURE_CUBE_MAP);$.unbindTexture()}else if(NJ){for(let JJ=0,FJ=i.length;JJ<FJ;JJ++){let wJ=i[JJ],e=Z.get(wJ),XJ=J.TEXTURE_2D;if(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)XJ=B.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(XJ,e.__webglTexture),xJ(XJ,wJ),MJ(y.__webglFramebuffer,B,wJ,J.COLOR_ATTACHMENT0+JJ,XJ,0),q(wJ))D(XJ)}$.unbindTexture()}else{let JJ=J.TEXTURE_2D;if(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)JJ=B.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(JJ,u.__webglTexture),xJ(JJ,O),O.mipmaps&&O.mipmaps.length>0)for(let FJ=0;FJ<O.mipmaps.length;FJ++)MJ(y.__webglFramebuffer[FJ],B,O,J.COLOR_ATTACHMENT0,JJ,FJ);else MJ(y.__webglFramebuffer,B,O,J.COLOR_ATTACHMENT0,JJ,0);if(q(O))D(JJ);$.unbindTexture()}if(B.depthBuffer)G0(B)}function yJ(B){let O=B.textures;for(let y=0,u=O.length;y<u;y++){let i=O[y];if(q(i)){let g=A(B),NJ=Z.get(i).__webglTexture;$.bindTexture(g,NJ),D(g),$.unbindTexture()}}}let AJ=[],RJ=[];function eJ(B){if(B.samples>0){if(IJ(B)===!1){let{textures:O,width:y,height:u}=B,i=J.COLOR_BUFFER_BIT,g=B.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,NJ=Z.get(B),JJ=O.length>1;if(JJ)for(let wJ=0;wJ<O.length;wJ++)$.bindFramebuffer(J.FRAMEBUFFER,NJ.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+wJ,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,NJ.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+wJ,J.TEXTURE_2D,null,0);$.bindFramebuffer(J.READ_FRAMEBUFFER,NJ.__webglMultisampledFramebuffer);let FJ=B.texture.mipmaps;if(FJ&&FJ.length>0)$.bindFramebuffer(J.DRAW_FRAMEBUFFER,NJ.__webglFramebuffer[0]);else $.bindFramebuffer(J.DRAW_FRAMEBUFFER,NJ.__webglFramebuffer);for(let wJ=0;wJ<O.length;wJ++){if(B.resolveDepthBuffer){if(B.depthBuffer)i|=J.DEPTH_BUFFER_BIT;if(B.stencilBuffer&&B.resolveStencilBuffer)i|=J.STENCIL_BUFFER_BIT}if(JJ){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,NJ.__webglColorRenderbuffer[wJ]);let e=Z.get(O[wJ]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,e,0)}if(J.blitFramebuffer(0,0,y,u,0,0,y,u,i,J.NEAREST),X===!0){if(AJ.length=0,RJ.length=0,AJ.push(J.COLOR_ATTACHMENT0+wJ),B.depthBuffer&&B.resolveDepthBuffer===!1)AJ.push(g),RJ.push(g),J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,RJ);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,AJ)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),JJ)for(let wJ=0;wJ<O.length;wJ++){$.bindFramebuffer(J.FRAMEBUFFER,NJ.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+wJ,J.RENDERBUFFER,NJ.__webglColorRenderbuffer[wJ]);let e=Z.get(O[wJ]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,NJ.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+wJ,J.TEXTURE_2D,e,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,NJ.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&X){let O=B.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[O])}}}function VJ(B){return Math.min(W.maxSamples,B.samples)}function IJ(B){let O=Z.get(B);return B.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&O.__useRenderToTexture!==!1}function q0(B){let O=Y.render.frame;if(G.get(B)!==O)G.set(B,O),B.update()}function E0(B,O){let{colorSpace:y,format:u,type:i}=B;if(B.isCompressedTexture===!0||B.isVideoTexture===!0)return O;if(y!==V9&&y!==z8)if(pJ.getTransfer(y)===aJ){if(u!==u0||i!==G8)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",y);return O}function K0(B){if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement)U.width=B.naturalWidth||B.width,U.height=B.naturalHeight||B.height;else if(typeof VideoFrame<"u"&&B instanceof VideoFrame)U.width=B.displayWidth,U.height=B.displayHeight;else U.width=B.width,U.height=B.height;return U}this.allocateTextureUnit=c,this.resetTextureUnits=d,this.setTexture2D=o,this.setTexture2DArray=l,this.setTexture3D=r,this.setTextureCube=x,this.rebindTextures=I,this.setupRenderTarget=tJ,this.updateRenderTargetMipmap=yJ,this.updateMultisampleRenderTarget=eJ,this.setupDepthRenderbuffer=G0,this.setupFrameBufferTexture=MJ,this.useMultisampledRTT=IJ}function cX(J,Q){function $(Z,W=z8){let K,Y=pJ.getTransfer(W);if(Z===G8)return J.UNSIGNED_BYTE;if(Z===H7)return J.UNSIGNED_SHORT_4_4_4_4;if(Z===Y7)return J.UNSIGNED_SHORT_5_5_5_1;if(Z===v$)return J.UNSIGNED_INT_5_9_9_9_REV;if(Z===f$)return J.UNSIGNED_INT_10F_11F_11F_REV;if(Z===j$)return J.BYTE;if(Z===y$)return J.SHORT;if(Z===M9)return J.UNSIGNED_SHORT;if(Z===K7)return J.INT;if(Z===e8)return J.UNSIGNED_INT;if(Z===E8)return J.FLOAT;if(Z===k9)return J.HALF_FLOAT;if(Z===b$)return J.ALPHA;if(Z===h$)return J.RGB;if(Z===u0)return J.RGBA;if(Z===X6)return J.DEPTH_COMPONENT;if(Z===L9)return J.DEPTH_STENCIL;if(Z===x$)return J.RED;if(Z===X7)return J.RED_INTEGER;if(Z===g$)return J.RG;if(Z===U7)return J.RG_INTEGER;if(Z===G7)return J.RGBA_INTEGER;if(Z===U6||Z===G6||Z===E6||Z===N6)if(Y===aJ)if(K=Q.get("WEBGL_compressed_texture_s3tc_srgb"),K!==null){if(Z===U6)return K.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(Z===G6)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(Z===E6)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(Z===N6)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(K=Q.get("WEBGL_compressed_texture_s3tc"),K!==null){if(Z===U6)return K.COMPRESSED_RGB_S3TC_DXT1_EXT;if(Z===G6)return K.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(Z===E6)return K.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(Z===N6)return K.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(Z===E7||Z===N7||Z===q7||Z===D7)if(K=Q.get("WEBGL_compressed_texture_pvrtc"),K!==null){if(Z===E7)return K.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(Z===N7)return K.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(Z===q7)return K.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(Z===D7)return K.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(Z===O7||Z===R7||Z===F7)if(K=Q.get("WEBGL_compressed_texture_etc"),K!==null){if(Z===O7||Z===R7)return Y===aJ?K.COMPRESSED_SRGB8_ETC2:K.COMPRESSED_RGB8_ETC2;if(Z===F7)return Y===aJ?K.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:K.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(Z===M7||Z===k7||Z===L7||Z===V7||Z===z7||Z===B7||Z===I7||Z===_7||Z===w7||Z===C7||Z===P7||Z===A7||Z===T7||Z===S7)if(K=Q.get("WEBGL_compressed_texture_astc"),K!==null){if(Z===M7)return Y===aJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:K.COMPRESSED_RGBA_ASTC_4x4_KHR;if(Z===k7)return Y===aJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:K.COMPRESSED_RGBA_ASTC_5x4_KHR;if(Z===L7)return Y===aJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:K.COMPRESSED_RGBA_ASTC_5x5_KHR;if(Z===V7)return Y===aJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:K.COMPRESSED_RGBA_ASTC_6x5_KHR;if(Z===z7)return Y===aJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:K.COMPRESSED_RGBA_ASTC_6x6_KHR;if(Z===B7)return Y===aJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:K.COMPRESSED_RGBA_ASTC_8x5_KHR;if(Z===I7)return Y===aJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:K.COMPRESSED_RGBA_ASTC_8x6_KHR;if(Z===_7)return Y===aJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:K.COMPRESSED_RGBA_ASTC_8x8_KHR;if(Z===w7)return Y===aJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:K.COMPRESSED_RGBA_ASTC_10x5_KHR;if(Z===C7)return Y===aJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:K.COMPRESSED_RGBA_ASTC_10x6_KHR;if(Z===P7)return Y===aJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:K.COMPRESSED_RGBA_ASTC_10x8_KHR;if(Z===A7)return Y===aJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:K.COMPRESSED_RGBA_ASTC_10x10_KHR;if(Z===T7)return Y===aJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:K.COMPRESSED_RGBA_ASTC_12x10_KHR;if(Z===S7)return Y===aJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:K.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(Z===j7||Z===y7||Z===v7)if(K=Q.get("EXT_texture_compression_bptc"),K!==null){if(Z===j7)return Y===aJ?K.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:K.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(Z===y7)return K.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(Z===v7)return K.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(Z===f7||Z===b7||Z===h7||Z===x7)if(K=Q.get("EXT_texture_compression_rgtc"),K!==null){if(Z===f7)return K.COMPRESSED_RED_RGTC1_EXT;if(Z===b7)return K.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(Z===h7)return K.COMPRESSED_RED_GREEN_RGTC2_EXT;if(Z===x7)return K.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(Z===J9)return J.UNSIGNED_INT_24_8;return J[Z]!==void 0?J[Z]:null}return{convert:$}}var nX=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sX=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class bZ{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let $=new B6(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new x0({vertexShader:nX,fragmentShader:sX,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new h0(new _9(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class hZ extends N8{constructor(J,Q){super();let $=this,Z=null,W=1,K=null,Y="local-floor",H=1,X=null,U=null,G=null,E=null,N=null,R=null,L=typeof XRWebGLBinding<"u",M=new bZ,q={},D=Q.getContextAttributes(),A=null,V=null,_=[],v=[],C=new cJ,T=null,m=new z0;m.viewport=new Z0;let z=new z0;z.viewport=new Z0;let k=[m,z],P=new EQ,d=null,c=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(n){let WJ=_[n];if(WJ===void 0)WJ=new I9,_[n]=WJ;return WJ.getTargetRaySpace()},this.getControllerGrip=function(n){let WJ=_[n];if(WJ===void 0)WJ=new I9,_[n]=WJ;return WJ.getGripSpace()},this.getHand=function(n){let WJ=_[n];if(WJ===void 0)WJ=new I9,_[n]=WJ;return WJ.getHandSpace()};function p(n){let WJ=v.indexOf(n.inputSource);if(WJ===-1)return;let QJ=_[WJ];if(QJ!==void 0)QJ.update(n.inputSource,n.frame,X||K),QJ.dispatchEvent({type:n.type,data:n.inputSource})}function o(){Z.removeEventListener("select",p),Z.removeEventListener("selectstart",p),Z.removeEventListener("selectend",p),Z.removeEventListener("squeeze",p),Z.removeEventListener("squeezestart",p),Z.removeEventListener("squeezeend",p),Z.removeEventListener("end",o),Z.removeEventListener("inputsourceschange",l);for(let n=0;n<_.length;n++){let WJ=v[n];if(WJ===null)continue;v[n]=null,_[n].disconnect(WJ)}d=null,c=null,M.reset();for(let n in q)delete q[n];J.setRenderTarget(A),N=null,E=null,G=null,Z=null,V=null,mJ.stop(),$.isPresenting=!1,J.setPixelRatio(T),J.setSize(C.width,C.height,!1),$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(n){if(W=n,$.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(n){if(Y=n,$.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return X||K},this.setReferenceSpace=function(n){X=n},this.getBaseLayer=function(){return E!==null?E:N},this.getBinding=function(){if(G===null&&L)G=new XRWebGLBinding(Z,Q);return G},this.getFrame=function(){return R},this.getSession=function(){return Z},this.setSession=async function(n){if(Z=n,Z!==null){if(A=J.getRenderTarget(),Z.addEventListener("select",p),Z.addEventListener("selectstart",p),Z.addEventListener("selectend",p),Z.addEventListener("squeeze",p),Z.addEventListener("squeezestart",p),Z.addEventListener("squeezeend",p),Z.addEventListener("end",o),Z.addEventListener("inputsourceschange",l),D.xrCompatible!==!0)await Q.makeXRCompatible();if(T=J.getPixelRatio(),J.getSize(C),!(L&&("createProjectionLayer"in XRWebGLBinding.prototype))){let QJ={antialias:D.antialias,alpha:!0,depth:D.depth,stencil:D.stencil,framebufferScaleFactor:W};N=new XRWebGLLayer(Z,Q,QJ),Z.updateRenderState({baseLayer:N}),J.setPixelRatio(1),J.setSize(N.framebufferWidth,N.framebufferHeight,!1),V=new $8(N.framebufferWidth,N.framebufferHeight,{format:u0,type:G8,colorSpace:J.outputColorSpace,stencilBuffer:D.stencil,resolveDepthBuffer:N.ignoreDepthValues===!1,resolveStencilBuffer:N.ignoreDepthValues===!1})}else{let QJ=null,MJ=null,TJ=null;if(D.depth)TJ=D.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,QJ=D.stencil?L9:X6,MJ=D.stencil?J9:e8;let SJ={colorFormat:Q.RGBA8,depthFormat:TJ,scaleFactor:W};G=this.getBinding(),E=G.createProjectionLayer(SJ),Z.updateRenderState({layers:[E]}),J.setPixelRatio(1),J.setSize(E.textureWidth,E.textureHeight,!1),V=new $8(E.textureWidth,E.textureHeight,{format:u0,type:G8,depthTexture:new z6(E.textureWidth,E.textureHeight,MJ,void 0,void 0,void 0,void 0,void 0,void 0,QJ),stencilBuffer:D.stencil,colorSpace:J.outputColorSpace,samples:D.antialias?4:0,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1})}V.isXRRenderTarget=!0,this.setFoveation(H),X=null,K=await Z.requestReferenceSpace(Y),mJ.setContext(Z),mJ.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(Z!==null)return Z.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function l(n){for(let WJ=0;WJ<n.removed.length;WJ++){let QJ=n.removed[WJ],MJ=v.indexOf(QJ);if(MJ>=0)v[MJ]=null,_[MJ].disconnect(QJ)}for(let WJ=0;WJ<n.added.length;WJ++){let QJ=n.added[WJ],MJ=v.indexOf(QJ);if(MJ===-1){for(let SJ=0;SJ<_.length;SJ++)if(SJ>=v.length){v.push(QJ),MJ=SJ;break}else if(v[SJ]===null){v[SJ]=QJ,MJ=SJ;break}if(MJ===-1)break}let TJ=_[MJ];if(TJ)TJ.connect(QJ)}}let r=new f,x=new f;function KJ(n,WJ,QJ){r.setFromMatrixPosition(WJ.matrixWorld),x.setFromMatrixPosition(QJ.matrixWorld);let MJ=r.distanceTo(x),TJ=WJ.projectionMatrix.elements,SJ=QJ.projectionMatrix.elements,G0=TJ[14]/(TJ[10]-1),I=TJ[14]/(TJ[10]+1),tJ=(TJ[9]+1)/TJ[5],yJ=(TJ[9]-1)/TJ[5],AJ=(TJ[8]-1)/TJ[0],RJ=(SJ[8]+1)/SJ[0],eJ=G0*AJ,VJ=G0*RJ,IJ=MJ/(-AJ+RJ),q0=IJ*-AJ;if(WJ.matrixWorld.decompose(n.position,n.quaternion,n.scale),n.translateX(q0),n.translateZ(IJ),n.matrixWorld.compose(n.position,n.quaternion,n.scale),n.matrixWorldInverse.copy(n.matrixWorld).invert(),TJ[10]===-1)n.projectionMatrix.copy(WJ.projectionMatrix),n.projectionMatrixInverse.copy(WJ.projectionMatrixInverse);else{let E0=G0+IJ,K0=I+IJ,B=eJ-q0,O=VJ+(MJ-q0),y=tJ*I/K0*E0,u=yJ*I/K0*E0;n.projectionMatrix.makePerspective(B,O,y,u,E0,K0),n.projectionMatrixInverse.copy(n.projectionMatrix).invert()}}function GJ(n,WJ){if(WJ===null)n.matrixWorld.copy(n.matrix);else n.matrixWorld.multiplyMatrices(WJ.matrixWorld,n.matrix);n.matrixWorldInverse.copy(n.matrixWorld).invert()}this.updateCamera=function(n){if(Z===null)return;let{near:WJ,far:QJ}=n;if(M.texture!==null){if(M.depthNear>0)WJ=M.depthNear;if(M.depthFar>0)QJ=M.depthFar}if(P.near=z.near=m.near=WJ,P.far=z.far=m.far=QJ,d!==P.near||c!==P.far)Z.updateRenderState({depthNear:P.near,depthFar:P.far}),d=P.near,c=P.far;P.layers.mask=n.layers.mask|6,m.layers.mask=P.layers.mask&3,z.layers.mask=P.layers.mask&5;let MJ=n.parent,TJ=P.cameras;GJ(P,MJ);for(let SJ=0;SJ<TJ.length;SJ++)GJ(TJ[SJ],MJ);if(TJ.length===2)KJ(P,m,z);else P.projectionMatrix.copy(m.projectionMatrix);PJ(n,P,MJ)};function PJ(n,WJ,QJ){if(QJ===null)n.matrix.copy(WJ.matrixWorld);else n.matrix.copy(QJ.matrixWorld),n.matrix.invert(),n.matrix.multiply(WJ.matrixWorld);if(n.matrix.decompose(n.position,n.quaternion,n.scale),n.updateMatrixWorld(!0),n.projectionMatrix.copy(WJ.projectionMatrix),n.projectionMatrixInverse.copy(WJ.projectionMatrixInverse),n.isPerspectiveCamera)n.fov=a9*2*Math.atan(1/n.projectionMatrix.elements[5]),n.zoom=1}this.getCamera=function(){return P},this.getFoveation=function(){if(E===null&&N===null)return;return H},this.setFoveation=function(n){if(H=n,E!==null)E.fixedFoveation=n;if(N!==null&&N.fixedFoveation!==void 0)N.fixedFoveation=n},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(P)},this.getCameraTexture=function(n){return q[n]};let xJ=null;function W0(n,WJ){if(U=WJ.getViewerPose(X||K),R=WJ,U!==null){let QJ=U.views;if(N!==null)J.setRenderTargetFramebuffer(V,N.framebuffer),J.setRenderTarget(V);let MJ=!1;if(QJ.length!==P.cameras.length)P.cameras.length=0,MJ=!0;for(let I=0;I<QJ.length;I++){let tJ=QJ[I],yJ=null;if(N!==null)yJ=N.getViewport(tJ);else{let RJ=G.getViewSubImage(E,tJ);if(yJ=RJ.viewport,I===0)J.setRenderTargetTextures(V,RJ.colorTexture,RJ.depthStencilTexture),J.setRenderTarget(V)}let AJ=k[I];if(AJ===void 0)AJ=new z0,AJ.layers.enable(I),AJ.viewport=new Z0,k[I]=AJ;if(AJ.matrix.fromArray(tJ.transform.matrix),AJ.matrix.decompose(AJ.position,AJ.quaternion,AJ.scale),AJ.projectionMatrix.fromArray(tJ.projectionMatrix),AJ.projectionMatrixInverse.copy(AJ.projectionMatrix).invert(),AJ.viewport.set(yJ.x,yJ.y,yJ.width,yJ.height),I===0)P.matrix.copy(AJ.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale);if(MJ===!0)P.cameras.push(AJ)}let TJ=Z.enabledFeatures;if(TJ&&TJ.includes("depth-sensing")&&Z.depthUsage=="gpu-optimized"&&L){G=$.getBinding();let I=G.getDepthInformation(QJ[0]);if(I&&I.isValid&&I.texture)M.init(I,Z.renderState)}if(TJ&&TJ.includes("camera-access")&&L){J.state.unbindTexture(),G=$.getBinding();for(let I=0;I<QJ.length;I++){let tJ=QJ[I].camera;if(tJ){let yJ=q[tJ];if(!yJ)yJ=new B6,q[tJ]=yJ;let AJ=G.getCameraImage(tJ);yJ.sourceTexture=AJ}}}}for(let QJ=0;QJ<_.length;QJ++){let MJ=v[QJ],TJ=_[QJ];if(MJ!==null&&TJ!==void 0)TJ.update(MJ,WJ,X||K)}if(xJ)xJ(n,WJ);if(WJ.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:WJ});R=null}let mJ=new wZ;mJ.setAnimationLoop(W0),this.setAnimationLoop=function(n){xJ=n},this.dispose=function(){}}}var A8=new m0,iX=new H0;function oX(J,Q){function $(q,D){if(q.matrixAutoUpdate===!0)q.updateMatrix();D.value.copy(q.matrix)}function Z(q,D){if(D.color.getRGB(q.fogColor.value,s7(J)),D.isFog)q.fogNear.value=D.near,q.fogFar.value=D.far;else if(D.isFogExp2)q.fogDensity.value=D.density}function W(q,D,A,V,_){if(D.isMeshBasicMaterial)K(q,D);else if(D.isMeshLambertMaterial)K(q,D);else if(D.isMeshToonMaterial)K(q,D),E(q,D);else if(D.isMeshPhongMaterial)K(q,D),G(q,D);else if(D.isMeshStandardMaterial){if(K(q,D),N(q,D),D.isMeshPhysicalMaterial)R(q,D,_)}else if(D.isMeshMatcapMaterial)K(q,D),L(q,D);else if(D.isMeshDepthMaterial)K(q,D);else if(D.isMeshDistanceMaterial)K(q,D),M(q,D);else if(D.isMeshNormalMaterial)K(q,D);else if(D.isLineBasicMaterial){if(Y(q,D),D.isLineDashedMaterial)H(q,D)}else if(D.isPointsMaterial)X(q,D,A,V);else if(D.isSpriteMaterial)U(q,D);else if(D.isShadowMaterial)q.color.value.copy(D.color),q.opacity.value=D.opacity;else if(D.isShaderMaterial)D.uniformsNeedUpdate=!1}function K(q,D){if(q.opacity.value=D.opacity,D.color)q.diffuse.value.copy(D.color);if(D.emissive)q.emissive.value.copy(D.emissive).multiplyScalar(D.emissiveIntensity);if(D.map)q.map.value=D.map,$(D.map,q.mapTransform);if(D.alphaMap)q.alphaMap.value=D.alphaMap,$(D.alphaMap,q.alphaMapTransform);if(D.bumpMap){if(q.bumpMap.value=D.bumpMap,$(D.bumpMap,q.bumpMapTransform),q.bumpScale.value=D.bumpScale,D.side===P0)q.bumpScale.value*=-1}if(D.normalMap){if(q.normalMap.value=D.normalMap,$(D.normalMap,q.normalMapTransform),q.normalScale.value.copy(D.normalScale),D.side===P0)q.normalScale.value.negate()}if(D.displacementMap)q.displacementMap.value=D.displacementMap,$(D.displacementMap,q.displacementMapTransform),q.displacementScale.value=D.displacementScale,q.displacementBias.value=D.displacementBias;if(D.emissiveMap)q.emissiveMap.value=D.emissiveMap,$(D.emissiveMap,q.emissiveMapTransform);if(D.specularMap)q.specularMap.value=D.specularMap,$(D.specularMap,q.specularMapTransform);if(D.alphaTest>0)q.alphaTest.value=D.alphaTest;let A=Q.get(D),V=A.envMap,_=A.envMapRotation;if(V){if(q.envMap.value=V,A8.copy(_),A8.x*=-1,A8.y*=-1,A8.z*=-1,V.isCubeTexture&&V.isRenderTargetTexture===!1)A8.y*=-1,A8.z*=-1;q.envMapRotation.value.setFromMatrix4(iX.makeRotationFromEuler(A8)),q.flipEnvMap.value=V.isCubeTexture&&V.isRenderTargetTexture===!1?-1:1,q.reflectivity.value=D.reflectivity,q.ior.value=D.ior,q.refractionRatio.value=D.refractionRatio}if(D.lightMap)q.lightMap.value=D.lightMap,q.lightMapIntensity.value=D.lightMapIntensity,$(D.lightMap,q.lightMapTransform);if(D.aoMap)q.aoMap.value=D.aoMap,q.aoMapIntensity.value=D.aoMapIntensity,$(D.aoMap,q.aoMapTransform)}function Y(q,D){if(q.diffuse.value.copy(D.color),q.opacity.value=D.opacity,D.map)q.map.value=D.map,$(D.map,q.mapTransform)}function H(q,D){q.dashSize.value=D.dashSize,q.totalSize.value=D.dashSize+D.gapSize,q.scale.value=D.scale}function X(q,D,A,V){if(q.diffuse.value.copy(D.color),q.opacity.value=D.opacity,q.size.value=D.size*A,q.scale.value=V*0.5,D.map)q.map.value=D.map,$(D.map,q.uvTransform);if(D.alphaMap)q.alphaMap.value=D.alphaMap,$(D.alphaMap,q.alphaMapTransform);if(D.alphaTest>0)q.alphaTest.value=D.alphaTest}function U(q,D){if(q.diffuse.value.copy(D.color),q.opacity.value=D.opacity,q.rotation.value=D.rotation,D.map)q.map.value=D.map,$(D.map,q.mapTransform);if(D.alphaMap)q.alphaMap.value=D.alphaMap,$(D.alphaMap,q.alphaMapTransform);if(D.alphaTest>0)q.alphaTest.value=D.alphaTest}function G(q,D){q.specular.value.copy(D.specular),q.shininess.value=Math.max(D.shininess,0.0001)}function E(q,D){if(D.gradientMap)q.gradientMap.value=D.gradientMap}function N(q,D){if(q.metalness.value=D.metalness,D.metalnessMap)q.metalnessMap.value=D.metalnessMap,$(D.metalnessMap,q.metalnessMapTransform);if(q.roughness.value=D.roughness,D.roughnessMap)q.roughnessMap.value=D.roughnessMap,$(D.roughnessMap,q.roughnessMapTransform);if(D.envMap)q.envMapIntensity.value=D.envMapIntensity}function R(q,D,A){if(q.ior.value=D.ior,D.sheen>0){if(q.sheenColor.value.copy(D.sheenColor).multiplyScalar(D.sheen),q.sheenRoughness.value=D.sheenRoughness,D.sheenColorMap)q.sheenColorMap.value=D.sheenColorMap,$(D.sheenColorMap,q.sheenColorMapTransform);if(D.sheenRoughnessMap)q.sheenRoughnessMap.value=D.sheenRoughnessMap,$(D.sheenRoughnessMap,q.sheenRoughnessMapTransform)}if(D.clearcoat>0){if(q.clearcoat.value=D.clearcoat,q.clearcoatRoughness.value=D.clearcoatRoughness,D.clearcoatMap)q.clearcoatMap.value=D.clearcoatMap,$(D.clearcoatMap,q.clearcoatMapTransform);if(D.clearcoatRoughnessMap)q.clearcoatRoughnessMap.value=D.clearcoatRoughnessMap,$(D.clearcoatRoughnessMap,q.clearcoatRoughnessMapTransform);if(D.clearcoatNormalMap){if(q.clearcoatNormalMap.value=D.clearcoatNormalMap,$(D.clearcoatNormalMap,q.clearcoatNormalMapTransform),q.clearcoatNormalScale.value.copy(D.clearcoatNormalScale),D.side===P0)q.clearcoatNormalScale.value.negate()}}if(D.dispersion>0)q.dispersion.value=D.dispersion;if(D.iridescence>0){if(q.iridescence.value=D.iridescence,q.iridescenceIOR.value=D.iridescenceIOR,q.iridescenceThicknessMinimum.value=D.iridescenceThicknessRange[0],q.iridescenceThicknessMaximum.value=D.iridescenceThicknessRange[1],D.iridescenceMap)q.iridescenceMap.value=D.iridescenceMap,$(D.iridescenceMap,q.iridescenceMapTransform);if(D.iridescenceThicknessMap)q.iridescenceThicknessMap.value=D.iridescenceThicknessMap,$(D.iridescenceThicknessMap,q.iridescenceThicknessMapTransform)}if(D.transmission>0){if(q.transmission.value=D.transmission,q.transmissionSamplerMap.value=A.texture,q.transmissionSamplerSize.value.set(A.width,A.height),D.transmissionMap)q.transmissionMap.value=D.transmissionMap,$(D.transmissionMap,q.transmissionMapTransform);if(q.thickness.value=D.thickness,D.thicknessMap)q.thicknessMap.value=D.thicknessMap,$(D.thicknessMap,q.thicknessMapTransform);q.attenuationDistance.value=D.attenuationDistance,q.attenuationColor.value.copy(D.attenuationColor)}if(D.anisotropy>0){if(q.anisotropyVector.value.set(D.anisotropy*Math.cos(D.anisotropyRotation),D.anisotropy*Math.sin(D.anisotropyRotation)),D.anisotropyMap)q.anisotropyMap.value=D.anisotropyMap,$(D.anisotropyMap,q.anisotropyMapTransform)}if(q.specularIntensity.value=D.specularIntensity,q.specularColor.value.copy(D.specularColor),D.specularColorMap)q.specularColorMap.value=D.specularColorMap,$(D.specularColorMap,q.specularColorMapTransform);if(D.specularIntensityMap)q.specularIntensityMap.value=D.specularIntensityMap,$(D.specularIntensityMap,q.specularIntensityMapTransform)}function L(q,D){if(D.matcap)q.matcap.value=D.matcap}function M(q,D){let A=Q.get(D).light;q.referencePosition.value.setFromMatrixPosition(A.matrixWorld),q.nearDistance.value=A.shadow.camera.near,q.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:Z,refreshMaterialUniforms:W}}function aX(J,Q,$,Z){let W={},K={},Y=[],H=J.getParameter(J.MAX_UNIFORM_BUFFER_BINDINGS);function X(A,V){let _=V.program;Z.uniformBlockBinding(A,_)}function U(A,V){let _=W[A.id];if(_===void 0)L(A),_=G(A),W[A.id]=_,A.addEventListener("dispose",q);let v=V.program;Z.updateUBOMapping(A,v);let C=Q.render.frame;if(K[A.id]!==C)N(A),K[A.id]=C}function G(A){let V=E();A.__bindingPointIndex=V;let _=J.createBuffer(),v=A.__size,C=A.usage;return J.bindBuffer(J.UNIFORM_BUFFER,_),J.bufferData(J.UNIFORM_BUFFER,v,C),J.bindBuffer(J.UNIFORM_BUFFER,null),J.bindBufferBase(J.UNIFORM_BUFFER,V,_),_}function E(){for(let A=0;A<H;A++)if(Y.indexOf(A)===-1)return Y.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function N(A){let V=W[A.id],_=A.uniforms,v=A.__cache;J.bindBuffer(J.UNIFORM_BUFFER,V);for(let C=0,T=_.length;C<T;C++){let m=Array.isArray(_[C])?_[C]:[_[C]];for(let z=0,k=m.length;z<k;z++){let P=m[z];if(R(P,C,z,v)===!0){let d=P.__offset,c=Array.isArray(P.value)?P.value:[P.value],p=0;for(let o=0;o<c.length;o++){let l=c[o],r=M(l);if(typeof l==="number"||typeof l==="boolean")P.__data[0]=l,J.bufferSubData(J.UNIFORM_BUFFER,d+p,P.__data);else if(l.isMatrix3)P.__data[0]=l.elements[0],P.__data[1]=l.elements[1],P.__data[2]=l.elements[2],P.__data[3]=0,P.__data[4]=l.elements[3],P.__data[5]=l.elements[4],P.__data[6]=l.elements[5],P.__data[7]=0,P.__data[8]=l.elements[6],P.__data[9]=l.elements[7],P.__data[10]=l.elements[8],P.__data[11]=0;else l.toArray(P.__data,p),p+=r.storage/Float32Array.BYTES_PER_ELEMENT}J.bufferSubData(J.UNIFORM_BUFFER,d,P.__data)}}}J.bindBuffer(J.UNIFORM_BUFFER,null)}function R(A,V,_,v){let C=A.value,T=V+"_"+_;if(v[T]===void 0){if(typeof C==="number"||typeof C==="boolean")v[T]=C;else v[T]=C.clone();return!0}else{let m=v[T];if(typeof C==="number"||typeof C==="boolean"){if(m!==C)return v[T]=C,!0}else if(m.equals(C)===!1)return m.copy(C),!0}return!1}function L(A){let V=A.uniforms,_=0,v=16;for(let T=0,m=V.length;T<m;T++){let z=Array.isArray(V[T])?V[T]:[V[T]];for(let k=0,P=z.length;k<P;k++){let d=z[k],c=Array.isArray(d.value)?d.value:[d.value];for(let p=0,o=c.length;p<o;p++){let l=c[p],r=M(l),x=_%v,KJ=x%r.boundary,GJ=x+KJ;if(_+=KJ,GJ!==0&&v-GJ<r.storage)_+=v-GJ;d.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),d.__offset=_,_+=r.storage}}}let C=_%v;if(C>0)_+=v-C;return A.__size=_,A.__cache={},this}function M(A){let V={boundary:0,storage:0};if(typeof A==="number"||typeof A==="boolean")V.boundary=4,V.storage=4;else if(A.isVector2)V.boundary=8,V.storage=8;else if(A.isVector3||A.isColor)V.boundary=16,V.storage=12;else if(A.isVector4)V.boundary=16,V.storage=16;else if(A.isMatrix3)V.boundary=48,V.storage=48;else if(A.isMatrix4)V.boundary=64,V.storage=64;else if(A.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A);return V}function q(A){let V=A.target;V.removeEventListener("dispose",q);let _=Y.indexOf(V.__bindingPointIndex);Y.splice(_,1),J.deleteBuffer(W[V.id]),delete W[V.id],delete K[V.id]}function D(){for(let A in W)J.deleteBuffer(W[A]);Y=[],W={},K={}}return{bind:X,update:U,dispose:D}}class xZ{constructor(J={}){let{canvas:Q=r$(),context:$=null,depth:Z=!0,stencil:W=!1,alpha:K=!1,antialias:Y=!1,premultipliedAlpha:H=!0,preserveDrawingBuffer:X=!1,powerPreference:U="default",failIfMajorPerformanceCaveat:G=!1,reversedDepthBuffer:E=!1}=J;this.isWebGLRenderer=!0;let N;if($!==null){if(typeof WebGLRenderingContext<"u"&&$ instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");N=$.getContextAttributes().alpha}else N=K;let R=new Uint32Array(4),L=new Int32Array(4),M=null,q=null,D=[],A=[];this.domElement=Q,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Q8,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let V=this,_=!1;this._outputColorSpace=l$;let v=0,C=0,T=null,m=-1,z=null,k=new Z0,P=new Z0,d=null,c=new lJ(0),p=0,o=Q.width,l=Q.height,r=1,x=null,KJ=null,GJ=new Z0(0,0,o,l),PJ=new Z0(0,0,o,l),xJ=!1,W0=new V6,mJ=!1,n=!1,WJ=new H0,QJ=new f,MJ=new Z0,TJ={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},SJ=!1;function G0(){return T===null?r:1}let I=$;function tJ(F,S){return Q.getContext(F,S)}try{let F={alpha:!0,depth:Z,stencil:W,antialias:Y,premultipliedAlpha:H,preserveDrawingBuffer:X,powerPreference:U,failIfMajorPerformanceCaveat:G};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${iQ}`);if(Q.addEventListener("webglcontextlost",HJ,!1),Q.addEventListener("webglcontextrestored",$J,!1),Q.addEventListener("webglcontextcreationerror",qJ,!1),I===null){if(I=tJ("webgl2",F),I===null)if(tJ("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let yJ,AJ,RJ,eJ,VJ,IJ,q0,E0,K0,B,O,y,u,i,g,NJ,JJ,FJ,wJ,e,XJ,kJ,LJ,UJ;function bJ(){if(yJ=new DY(I),yJ.init(),kJ=new cX(I,yJ),AJ=new YY(I,yJ,J,kJ),RJ=new lX(I,yJ),AJ.reversedDepthBuffer&&E)RJ.buffers.depth.setReversed(!0);eJ=new FY(I),VJ=new TX,IJ=new uX(I,yJ,RJ,VJ,AJ,kJ,eJ),q0=new UY(V),E0=new qY(V),K0=new BW(I),LJ=new KY(I,K0),B=new OY(I,K0,eJ,LJ),O=new kY(I,B,K0,eJ),wJ=new MY(I,AJ,IJ),NJ=new XY(VJ),y=new AX(V,q0,E0,yJ,AJ,LJ,NJ),u=new oX(V,VJ),i=new jX,g=new xX(yJ),FJ=new WY(V,q0,E0,RJ,O,N,H),JJ=new mX(V,O,AJ),UJ=new aX(I,eJ,AJ,RJ),e=new HY(I,yJ,eJ),XJ=new RY(I,yJ,eJ),eJ.programs=y.programs,V.capabilities=AJ,V.extensions=yJ,V.properties=VJ,V.renderLists=i,V.shadowMap=JJ,V.state=RJ,V.info=eJ}bJ();let w=new hZ(V,I);this.xr=w,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let F=yJ.get("WEBGL_lose_context");if(F)F.loseContext()},this.forceContextRestore=function(){let F=yJ.get("WEBGL_lose_context");if(F)F.restoreContext()},this.getPixelRatio=function(){return r},this.setPixelRatio=function(F){if(F===void 0)return;r=F,this.setSize(o,l,!1)},this.getSize=function(F){return F.set(o,l)},this.setSize=function(F,S,b=!0){if(w.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(o=F,l=S,Q.width=Math.floor(F*r),Q.height=Math.floor(S*r),b===!0)Q.style.width=F+"px",Q.style.height=S+"px";this.setViewport(0,0,F,S)},this.getDrawingBufferSize=function(F){return F.set(o*r,l*r).floor()},this.setDrawingBufferSize=function(F,S,b){o=F,l=S,r=b,Q.width=Math.floor(F*b),Q.height=Math.floor(S*b),this.setViewport(0,0,F,S)},this.getCurrentViewport=function(F){return F.copy(k)},this.getViewport=function(F){return F.copy(GJ)},this.setViewport=function(F,S,b,h){if(F.isVector4)GJ.set(F.x,F.y,F.z,F.w);else GJ.set(F,S,b,h);RJ.viewport(k.copy(GJ).multiplyScalar(r).round())},this.getScissor=function(F){return F.copy(PJ)},this.setScissor=function(F,S,b,h){if(F.isVector4)PJ.set(F.x,F.y,F.z,F.w);else PJ.set(F,S,b,h);RJ.scissor(P.copy(PJ).multiplyScalar(r).round())},this.getScissorTest=function(){return xJ},this.setScissorTest=function(F){RJ.setScissorTest(xJ=F)},this.setOpaqueSort=function(F){x=F},this.setTransparentSort=function(F){KJ=F},this.getClearColor=function(F){return F.copy(FJ.getClearColor())},this.setClearColor=function(){FJ.setClearColor(...arguments)},this.getClearAlpha=function(){return FJ.getClearAlpha()},this.setClearAlpha=function(){FJ.setClearAlpha(...arguments)},this.clear=function(F=!0,S=!0,b=!0){let h=0;if(F){let j=!1;if(T!==null){let t=T.texture.format;j=t===G7||t===U7||t===X7}if(j){let t=T.texture.type,YJ=t===G8||t===e8||t===M9||t===J9||t===H7||t===Y7,DJ=FJ.getClearColor(),EJ=FJ.getClearAlpha(),_J=DJ.r,CJ=DJ.g,zJ=DJ.b;if(YJ)R[0]=_J,R[1]=CJ,R[2]=zJ,R[3]=EJ,I.clearBufferuiv(I.COLOR,0,R);else L[0]=_J,L[1]=CJ,L[2]=zJ,L[3]=EJ,I.clearBufferiv(I.COLOR,0,L)}else h|=I.COLOR_BUFFER_BIT}if(S)h|=I.DEPTH_BUFFER_BIT;if(b)h|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);I.clear(h)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){Q.removeEventListener("webglcontextlost",HJ,!1),Q.removeEventListener("webglcontextrestored",$J,!1),Q.removeEventListener("webglcontextcreationerror",qJ,!1),FJ.dispose(),i.dispose(),g.dispose(),VJ.dispose(),q0.dispose(),E0.dispose(),O.dispose(),LJ.dispose(),UJ.dispose(),y.dispose(),w.dispose(),w.removeEventListener("sessionstart",g0),w.removeEventListener("sessionend",p0),D8.stop()};function HJ(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function $J(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let F=eJ.autoReset,S=JJ.enabled,b=JJ.autoUpdate,h=JJ.needsUpdate,j=JJ.type;bJ(),eJ.autoReset=F,JJ.enabled=S,JJ.autoUpdate=b,JJ.needsUpdate=h,JJ.type=j}function qJ(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function a(F){let S=F.target;S.removeEventListener("dispose",a),s(S)}function s(F){OJ(F),VJ.remove(F)}function OJ(F){let S=VJ.get(F).programs;if(S!==void 0){if(S.forEach(function(b){y.releaseProgram(b)}),F.isShaderMaterial)y.releaseShaderCache(F)}}this.renderBufferDirect=function(F,S,b,h,j,t){if(S===null)S=TJ;let YJ=j.isMesh&&j.matrixWorld.determinant()<0,DJ=gZ(F,S,b,h,j);RJ.setMaterial(h,YJ);let EJ=b.index,_J=1;if(h.wireframe===!0){if(EJ=B.getWireframeAttribute(b),EJ===void 0)return;_J=2}let CJ=b.drawRange,zJ=b.attributes.position,hJ=CJ.start*_J,sJ=(CJ.start+CJ.count)*_J;if(t!==null)hJ=Math.max(hJ,t.start*_J),sJ=Math.min(sJ,(t.start+t.count)*_J);if(EJ!==null)hJ=Math.max(hJ,0),sJ=Math.min(sJ,EJ.count);else if(zJ!==void 0&&zJ!==null)hJ=Math.max(hJ,0),sJ=Math.min(sJ,zJ.count);let $0=sJ-hJ;if($0<0||$0===1/0)return;LJ.setup(j,h,DJ,b,EJ);let rJ,oJ=e;if(EJ!==null)rJ=K0.get(EJ),oJ=XJ,oJ.setIndex(rJ);if(j.isMesh)if(h.wireframe===!0)RJ.setLineWidth(h.wireframeLinewidth*G0()),oJ.setMode(I.LINES);else oJ.setMode(I.TRIANGLES);else if(j.isLine){let BJ=h.linewidth;if(BJ===void 0)BJ=1;if(RJ.setLineWidth(BJ*G0()),j.isLineSegments)oJ.setMode(I.LINES);else if(j.isLineLoop)oJ.setMode(I.LINE_LOOP);else oJ.setMode(I.LINE_STRIP)}else if(j.isPoints)oJ.setMode(I.POINTS);else if(j.isSprite)oJ.setMode(I.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)s8("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),oJ.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(!yJ.get("WEBGL_multi_draw")){let{_multiDrawStarts:BJ,_multiDrawCounts:J0,_multiDrawCount:dJ}=j,B0=EJ?K0.get(EJ).bytesPerElement:1,j8=VJ.get(h).currentProgram.getUniforms();for(let I0=0;I0<dJ;I0++)j8.setValue(I,"_gl_DrawID",I0),oJ.render(BJ[I0]/B0,J0[I0])}else oJ.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else if(j.isInstancedMesh)oJ.renderInstances(hJ,$0,j.count);else if(b.isInstancedBufferGeometry){let BJ=b._maxInstanceCount!==void 0?b._maxInstanceCount:1/0,J0=Math.min(b.instanceCount,BJ);oJ.renderInstances(hJ,$0,J0)}else oJ.render(hJ,$0)};function jJ(F,S,b){if(F.transparent===!0&&F.side===l0&&F.forceSinglePass===!1)F.side=P0,F.needsUpdate=!0,A9(F,S,b),F.side=i8,F.needsUpdate=!0,A9(F,S,b),F.side=l0;else A9(F,S,b)}this.compile=function(F,S,b=null){if(b===null)b=F;if(q=g.get(b),q.init(S),A.push(q),b.traverseVisible(function(j){if(j.isLight&&j.layers.test(S.layers)){if(q.pushLight(j),j.castShadow)q.pushShadow(j)}}),F!==b)F.traverseVisible(function(j){if(j.isLight&&j.layers.test(S.layers)){if(q.pushLight(j),j.castShadow)q.pushShadow(j)}});q.setupLights();let h=new Set;return F.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let t=j.material;if(t)if(Array.isArray(t))for(let YJ=0;YJ<t.length;YJ++){let DJ=t[YJ];jJ(DJ,b,j),h.add(DJ)}else jJ(t,b,j),h.add(t)}),q=A.pop(),h},this.compileAsync=function(F,S,b=null){let h=this.compile(F,S,b);return new Promise((j)=>{function t(){if(h.forEach(function(YJ){if(VJ.get(YJ).currentProgram.isReady())h.delete(YJ)}),h.size===0){j(F);return}setTimeout(t,10)}if(yJ.get("KHR_parallel_shader_compile")!==null)t();else setTimeout(t,10)})};let iJ=null;function nJ(F){if(iJ)iJ(F)}function g0(){D8.stop()}function p0(){D8.start()}let D8=new wZ;if(D8.setAnimationLoop(nJ),typeof self<"u")D8.setContext(self);this.setAnimationLoop=function(F){iJ=F,w.setAnimationLoop(F),F===null?D8.stop():D8.start()},w.addEventListener("sessionstart",g0),w.addEventListener("sessionend",p0),this.render=function(F,S){if(S!==void 0&&S.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(F.matrixWorldAutoUpdate===!0)F.updateMatrixWorld();if(S.parent===null&&S.matrixWorldAutoUpdate===!0)S.updateMatrixWorld();if(w.enabled===!0&&w.isPresenting===!0){if(w.cameraAutoUpdate===!0)w.updateCamera(S);S=w.getCamera()}if(F.isScene===!0)F.onBeforeRender(V,F,S,T);if(q=g.get(F,A.length),q.init(S),A.push(q),WJ.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse),W0.setFromProjectionMatrix(WJ,d7,S.reversedDepth),n=this.localClippingEnabled,mJ=NJ.init(this.clippingPlanes,n),M=i.get(F,D.length),M.init(),D.push(M),w.enabled===!0&&w.isPresenting===!0){let t=V.xr.getDepthSensingMesh();if(t!==null)A6(t,S,-1/0,V.sortObjects)}if(A6(F,S,0,V.sortObjects),M.finish(),V.sortObjects===!0)M.sort(x,KJ);if(SJ=w.enabled===!1||w.isPresenting===!1||w.hasDepthSensing()===!1,SJ)FJ.addToRenderList(M,F);if(this.info.render.frame++,mJ===!0)NJ.beginShadows();let b=q.state.shadowsArray;if(JJ.render(b,F,S),mJ===!0)NJ.endShadows();if(this.info.autoReset===!0)this.info.reset();let{opaque:h,transmissive:j}=M;if(q.setupLights(),S.isArrayCamera){let t=S.cameras;if(j.length>0)for(let YJ=0,DJ=t.length;YJ<DJ;YJ++){let EJ=t[YJ];_Q(h,j,F,EJ)}if(SJ)FJ.render(F);for(let YJ=0,DJ=t.length;YJ<DJ;YJ++){let EJ=t[YJ];IQ(M,F,EJ,EJ.viewport)}}else{if(j.length>0)_Q(h,j,F,S);if(SJ)FJ.render(F);IQ(M,F,S)}if(T!==null&&C===0)IJ.updateMultisampleRenderTarget(T),IJ.updateRenderTargetMipmap(T);if(F.isScene===!0)F.onAfterRender(V,F,S);if(LJ.resetDefaultState(),m=-1,z=null,A.pop(),A.length>0){if(q=A[A.length-1],mJ===!0)NJ.setGlobalState(V.clippingPlanes,q.state.camera)}else q=null;if(D.pop(),D.length>0)M=D[D.length-1];else M=null};function A6(F,S,b,h){if(F.visible===!1)return;if(F.layers.test(S.layers)){if(F.isGroup)b=F.renderOrder;else if(F.isLOD){if(F.autoUpdate===!0)F.update(S)}else if(F.isLight){if(q.pushLight(F),F.castShadow)q.pushShadow(F)}else if(F.isSprite){if(!F.frustumCulled||W0.intersectsSprite(F)){if(h)MJ.setFromMatrixPosition(F.matrixWorld).applyMatrix4(WJ);let YJ=O.update(F),DJ=F.material;if(DJ.visible)M.push(F,YJ,DJ,b,MJ.z,null)}}else if(F.isMesh||F.isLine||F.isPoints){if(!F.frustumCulled||W0.intersectsObject(F)){let YJ=O.update(F),DJ=F.material;if(h){if(F.boundingSphere!==void 0){if(F.boundingSphere===null)F.computeBoundingSphere();MJ.copy(F.boundingSphere.center)}else{if(YJ.boundingSphere===null)YJ.computeBoundingSphere();MJ.copy(YJ.boundingSphere.center)}MJ.applyMatrix4(F.matrixWorld).applyMatrix4(WJ)}if(Array.isArray(DJ)){let EJ=YJ.groups;for(let _J=0,CJ=EJ.length;_J<CJ;_J++){let zJ=EJ[_J],hJ=DJ[zJ.materialIndex];if(hJ&&hJ.visible)M.push(F,YJ,hJ,b,MJ.z,zJ)}}else if(DJ.visible)M.push(F,YJ,DJ,b,MJ.z,null)}}}let t=F.children;for(let YJ=0,DJ=t.length;YJ<DJ;YJ++)A6(t[YJ],S,b,h)}function IQ(F,S,b,h){let{opaque:j,transmissive:t,transparent:YJ}=F;if(q.setupLightsView(b),mJ===!0)NJ.setGlobalState(V.clippingPlanes,b);if(h)RJ.viewport(k.copy(h));if(j.length>0)P9(j,S,b);if(t.length>0)P9(t,S,b);if(YJ.length>0)P9(YJ,S,b);RJ.buffers.depth.setTest(!0),RJ.buffers.depth.setMask(!0),RJ.buffers.color.setMask(!0),RJ.setPolygonOffset(!1)}function _Q(F,S,b,h){if((b.isScene===!0?b.overrideMaterial:null)!==null)return;if(q.state.transmissionRenderTarget[h.id]===void 0)q.state.transmissionRenderTarget[h.id]=new $8(1,1,{generateMipmaps:!0,type:yJ.has("EXT_color_buffer_half_float")||yJ.has("EXT_color_buffer_float")?k9:G8,minFilter:t8,samples:4,stencilBuffer:W,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pJ.workingColorSpace});let t=q.state.transmissionRenderTarget[h.id],YJ=h.viewport||k;t.setSize(YJ.z*V.transmissionResolutionScale,YJ.w*V.transmissionResolutionScale);let DJ=V.getRenderTarget(),EJ=V.getActiveCubeFace(),_J=V.getActiveMipmapLevel();if(V.setRenderTarget(t),V.getClearColor(c),p=V.getClearAlpha(),p<1)V.setClearColor(16777215,0.5);if(V.clear(),SJ)FJ.render(b);let CJ=V.toneMapping;V.toneMapping=Q8;let zJ=h.viewport;if(h.viewport!==void 0)h.viewport=void 0;if(q.setupLightsView(h),mJ===!0)NJ.setGlobalState(V.clippingPlanes,h);if(P9(F,b,h),IJ.updateMultisampleRenderTarget(t),IJ.updateRenderTargetMipmap(t),yJ.has("WEBGL_multisampled_render_to_texture")===!1){let hJ=!1;for(let sJ=0,$0=S.length;sJ<$0;sJ++){let rJ=S[sJ],oJ=rJ.object,BJ=rJ.geometry,J0=rJ.material,dJ=rJ.group;if(J0.side===l0&&oJ.layers.test(h.layers)){let B0=J0.side;J0.side=P0,J0.needsUpdate=!0,wQ(oJ,b,h,BJ,J0,dJ),J0.side=B0,J0.needsUpdate=!0,hJ=!0}}if(hJ===!0)IJ.updateMultisampleRenderTarget(t),IJ.updateRenderTargetMipmap(t)}if(V.setRenderTarget(DJ,EJ,_J),V.setClearColor(c,p),zJ!==void 0)h.viewport=zJ;V.toneMapping=CJ}function P9(F,S,b){let h=S.isScene===!0?S.overrideMaterial:null;for(let j=0,t=F.length;j<t;j++){let YJ=F[j],DJ=YJ.object,EJ=YJ.geometry,_J=YJ.group,CJ=YJ.material;if(CJ.allowOverride===!0&&h!==null)CJ=h;if(DJ.layers.test(b.layers))wQ(DJ,S,b,EJ,CJ,_J)}}function wQ(F,S,b,h,j,t){if(F.onBeforeRender(V,S,b,h,j,t),F.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),j.onBeforeRender(V,S,b,h,F,t),j.transparent===!0&&j.side===l0&&j.forceSinglePass===!1)j.side=P0,j.needsUpdate=!0,V.renderBufferDirect(b,S,h,j,F,t),j.side=i8,j.needsUpdate=!0,V.renderBufferDirect(b,S,h,j,F,t),j.side=l0;else V.renderBufferDirect(b,S,h,j,F,t);F.onAfterRender(V,S,b,h,j,t)}function A9(F,S,b){if(S.isScene!==!0)S=TJ;let h=VJ.get(F),j=q.state.lights,t=q.state.shadowsArray,YJ=j.state.version,DJ=y.getParameters(F,j.state,t,S,b),EJ=y.getProgramCacheKey(DJ),_J=h.programs;if(h.environment=F.isMeshStandardMaterial?S.environment:null,h.fog=S.fog,h.envMap=(F.isMeshStandardMaterial?E0:q0).get(F.envMap||h.environment),h.envMapRotation=h.environment!==null&&F.envMap===null?S.environmentRotation:F.envMapRotation,_J===void 0)F.addEventListener("dispose",a),_J=new Map,h.programs=_J;let CJ=_J.get(EJ);if(CJ!==void 0){if(h.currentProgram===CJ&&h.lightsStateVersion===YJ)return PQ(F,DJ),CJ}else DJ.uniforms=y.getUniforms(F),F.onBeforeCompile(DJ,V),CJ=y.acquireProgram(DJ,EJ),_J.set(EJ,CJ),h.uniforms=DJ.uniforms;let zJ=h.uniforms;if(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)zJ.clippingPlanes=NJ.uniform;if(PQ(F,DJ),h.needsLights=mZ(F),h.lightsStateVersion=YJ,h.needsLights)zJ.ambientLightColor.value=j.state.ambient,zJ.lightProbe.value=j.state.probe,zJ.directionalLights.value=j.state.directional,zJ.directionalLightShadows.value=j.state.directionalShadow,zJ.spotLights.value=j.state.spot,zJ.spotLightShadows.value=j.state.spotShadow,zJ.rectAreaLights.value=j.state.rectArea,zJ.ltc_1.value=j.state.rectAreaLTC1,zJ.ltc_2.value=j.state.rectAreaLTC2,zJ.pointLights.value=j.state.point,zJ.pointLightShadows.value=j.state.pointShadow,zJ.hemisphereLights.value=j.state.hemi,zJ.directionalShadowMap.value=j.state.directionalShadowMap,zJ.directionalShadowMatrix.value=j.state.directionalShadowMatrix,zJ.spotShadowMap.value=j.state.spotShadowMap,zJ.spotLightMatrix.value=j.state.spotLightMatrix,zJ.spotLightMap.value=j.state.spotLightMap,zJ.pointShadowMap.value=j.state.pointShadowMap,zJ.pointShadowMatrix.value=j.state.pointShadowMatrix;return h.currentProgram=CJ,h.uniformsList=null,CJ}function CQ(F){if(F.uniformsList===null){let S=F.currentProgram.getUniforms();F.uniformsList=C9.seqWithValue(S.seq,F.uniforms)}return F.uniformsList}function PQ(F,S){let b=VJ.get(F);b.outputColorSpace=S.outputColorSpace,b.batching=S.batching,b.batchingColor=S.batchingColor,b.instancing=S.instancing,b.instancingColor=S.instancingColor,b.instancingMorph=S.instancingMorph,b.skinning=S.skinning,b.morphTargets=S.morphTargets,b.morphNormals=S.morphNormals,b.morphColors=S.morphColors,b.morphTargetsCount=S.morphTargetsCount,b.numClippingPlanes=S.numClippingPlanes,b.numIntersection=S.numClipIntersection,b.vertexAlphas=S.vertexAlphas,b.vertexTangents=S.vertexTangents,b.toneMapping=S.toneMapping}function gZ(F,S,b,h,j){if(S.isScene!==!0)S=TJ;IJ.resetTextureUnits();let t=S.fog,YJ=h.isMeshStandardMaterial?S.environment:null,DJ=T===null?V.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:V9,EJ=(h.isMeshStandardMaterial?E0:q0).get(h.envMap||YJ),_J=h.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,CJ=!!b.attributes.tangent&&(!!h.normalMap||h.anisotropy>0),zJ=!!b.morphAttributes.position,hJ=!!b.morphAttributes.normal,sJ=!!b.morphAttributes.color,$0=Q8;if(h.toneMapped){if(T===null||T.isXRRenderTarget===!0)$0=V.toneMapping}let rJ=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,oJ=rJ!==void 0?rJ.length:0,BJ=VJ.get(h),J0=q.state.lights;if(mJ===!0){if(n===!0||F!==z){let F0=F===z&&h.id===m;NJ.setState(h,F,F0)}}let dJ=!1;if(h.version===BJ.__version){if(BJ.needsLights&&BJ.lightsStateVersion!==J0.state.version)dJ=!0;else if(BJ.outputColorSpace!==DJ)dJ=!0;else if(j.isBatchedMesh&&BJ.batching===!1)dJ=!0;else if(!j.isBatchedMesh&&BJ.batching===!0)dJ=!0;else if(j.isBatchedMesh&&BJ.batchingColor===!0&&j.colorTexture===null)dJ=!0;else if(j.isBatchedMesh&&BJ.batchingColor===!1&&j.colorTexture!==null)dJ=!0;else if(j.isInstancedMesh&&BJ.instancing===!1)dJ=!0;else if(!j.isInstancedMesh&&BJ.instancing===!0)dJ=!0;else if(j.isSkinnedMesh&&BJ.skinning===!1)dJ=!0;else if(!j.isSkinnedMesh&&BJ.skinning===!0)dJ=!0;else if(j.isInstancedMesh&&BJ.instancingColor===!0&&j.instanceColor===null)dJ=!0;else if(j.isInstancedMesh&&BJ.instancingColor===!1&&j.instanceColor!==null)dJ=!0;else if(j.isInstancedMesh&&BJ.instancingMorph===!0&&j.morphTexture===null)dJ=!0;else if(j.isInstancedMesh&&BJ.instancingMorph===!1&&j.morphTexture!==null)dJ=!0;else if(BJ.envMap!==EJ)dJ=!0;else if(h.fog===!0&&BJ.fog!==t)dJ=!0;else if(BJ.numClippingPlanes!==void 0&&(BJ.numClippingPlanes!==NJ.numPlanes||BJ.numIntersection!==NJ.numIntersection))dJ=!0;else if(BJ.vertexAlphas!==_J)dJ=!0;else if(BJ.vertexTangents!==CJ)dJ=!0;else if(BJ.morphTargets!==zJ)dJ=!0;else if(BJ.morphNormals!==hJ)dJ=!0;else if(BJ.morphColors!==sJ)dJ=!0;else if(BJ.toneMapping!==$0)dJ=!0;else if(BJ.morphTargetsCount!==oJ)dJ=!0}else dJ=!0,BJ.__version=h.version;let B0=BJ.currentProgram;if(dJ===!0)B0=A9(h,S,j);let j8=!1,I0=!1,Y9=!1,Q0=B0.getUniforms(),A0=BJ.uniforms;if(RJ.useProgram(B0.program))j8=!0,I0=!0,Y9=!0;if(h.id!==m)m=h.id,I0=!0;if(j8||z!==F){if(RJ.buffers.depth.getReversed()&&F.reversedDepth!==!0)F._reversedDepth=!0,F.updateProjectionMatrix();Q0.setValue(I,"projectionMatrix",F.projectionMatrix),Q0.setValue(I,"viewMatrix",F.matrixWorldInverse);let L0=Q0.map.cameraPosition;if(L0!==void 0)L0.setValue(I,QJ.setFromMatrixPosition(F.matrixWorld));if(AJ.logarithmicDepthBuffer)Q0.setValue(I,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2));if(h.isMeshPhongMaterial||h.isMeshToonMaterial||h.isMeshLambertMaterial||h.isMeshBasicMaterial||h.isMeshStandardMaterial||h.isShaderMaterial)Q0.setValue(I,"isOrthographic",F.isOrthographicCamera===!0);if(z!==F)z=F,I0=!0,Y9=!0}if(j.isSkinnedMesh){Q0.setOptional(I,j,"bindMatrix"),Q0.setOptional(I,j,"bindMatrixInverse");let F0=j.skeleton;if(F0){if(F0.boneTexture===null)F0.computeBoneTexture();Q0.setValue(I,"boneTexture",F0.boneTexture,IJ)}}if(j.isBatchedMesh){if(Q0.setOptional(I,j,"batchingTexture"),Q0.setValue(I,"batchingTexture",j._matricesTexture,IJ),Q0.setOptional(I,j,"batchingIdTexture"),Q0.setValue(I,"batchingIdTexture",j._indirectTexture,IJ),Q0.setOptional(I,j,"batchingColorTexture"),j._colorsTexture!==null)Q0.setValue(I,"batchingColorTexture",j._colorsTexture,IJ)}let T0=b.morphAttributes;if(T0.position!==void 0||T0.normal!==void 0||T0.color!==void 0)wJ.update(j,b,B0);if(I0||BJ.receiveShadow!==j.receiveShadow)BJ.receiveShadow=j.receiveShadow,Q0.setValue(I,"receiveShadow",j.receiveShadow);if(h.isMeshGouraudMaterial&&h.envMap!==null)A0.envMap.value=EJ,A0.flipEnvMap.value=EJ.isCubeTexture&&EJ.isRenderTargetTexture===!1?-1:1;if(h.isMeshStandardMaterial&&h.envMap===null&&S.environment!==null)A0.envMapIntensity.value=S.environmentIntensity;if(I0){if(Q0.setValue(I,"toneMappingExposure",V.toneMappingExposure),BJ.needsLights)pZ(A0,Y9);if(t&&h.fog===!0)u.refreshFogUniforms(A0,t);u.refreshMaterialUniforms(A0,h,r,l,q.state.transmissionRenderTarget[F.id]),C9.upload(I,CQ(BJ),A0,IJ)}if(h.isShaderMaterial&&h.uniformsNeedUpdate===!0)C9.upload(I,CQ(BJ),A0,IJ),h.uniformsNeedUpdate=!1;if(h.isSpriteMaterial)Q0.setValue(I,"center",j.center);if(Q0.setValue(I,"modelViewMatrix",j.modelViewMatrix),Q0.setValue(I,"normalMatrix",j.normalMatrix),Q0.setValue(I,"modelMatrix",j.matrixWorld),h.isShaderMaterial||h.isRawShaderMaterial){let F0=h.uniformsGroups;for(let L0=0,T6=F0.length;L0<T6;L0++){let O8=F0[L0];UJ.update(O8,B0),UJ.bind(O8,B0)}}return B0}function pZ(F,S){F.ambientLightColor.needsUpdate=S,F.lightProbe.needsUpdate=S,F.directionalLights.needsUpdate=S,F.directionalLightShadows.needsUpdate=S,F.pointLights.needsUpdate=S,F.pointLightShadows.needsUpdate=S,F.spotLights.needsUpdate=S,F.spotLightShadows.needsUpdate=S,F.rectAreaLights.needsUpdate=S,F.hemisphereLights.needsUpdate=S}function mZ(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return v},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(F,S,b){let h=VJ.get(F);if(h.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,h.__autoAllocateDepthBuffer===!1)h.__useRenderToTexture=!1;VJ.get(F.texture).__webglTexture=S,VJ.get(F.depthTexture).__webglTexture=h.__autoAllocateDepthBuffer?void 0:b,h.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,S){let b=VJ.get(F);b.__webglFramebuffer=S,b.__useDefaultFramebuffer=S===void 0};let dZ=I.createFramebuffer();this.setRenderTarget=function(F,S=0,b=0){T=F,v=S,C=b;let h=!0,j=null,t=!1,YJ=!1;if(F){let EJ=VJ.get(F);if(EJ.__useDefaultFramebuffer!==void 0)RJ.bindFramebuffer(I.FRAMEBUFFER,null),h=!1;else if(EJ.__webglFramebuffer===void 0)IJ.setupRenderTarget(F);else if(EJ.__hasExternalTextures)IJ.rebindTextures(F,VJ.get(F.texture).__webglTexture,VJ.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let zJ=F.depthTexture;if(EJ.__boundDepthTexture!==zJ){if(zJ!==null&&VJ.has(zJ)&&(F.width!==zJ.image.width||F.height!==zJ.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");IJ.setupDepthRenderbuffer(F)}}let _J=F.texture;if(_J.isData3DTexture||_J.isDataArrayTexture||_J.isCompressedArrayTexture)YJ=!0;let CJ=VJ.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget){if(Array.isArray(CJ[S]))j=CJ[S][b];else j=CJ[S];t=!0}else if(F.samples>0&&IJ.useMultisampledRTT(F)===!1)j=VJ.get(F).__webglMultisampledFramebuffer;else if(Array.isArray(CJ))j=CJ[b];else j=CJ;k.copy(F.viewport),P.copy(F.scissor),d=F.scissorTest}else k.copy(GJ).multiplyScalar(r).floor(),P.copy(PJ).multiplyScalar(r).floor(),d=xJ;if(b!==0)j=dZ;if(RJ.bindFramebuffer(I.FRAMEBUFFER,j)&&h)RJ.drawBuffers(F,j);if(RJ.viewport(k),RJ.scissor(P),RJ.setScissorTest(d),t){let EJ=VJ.get(F.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+S,EJ.__webglTexture,b)}else if(YJ){let EJ=S;for(let _J=0;_J<F.textures.length;_J++){let CJ=VJ.get(F.textures[_J]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+_J,CJ.__webglTexture,b,EJ)}}else if(F!==null&&b!==0){let EJ=VJ.get(F.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,EJ.__webglTexture,b)}m=-1},this.readRenderTargetPixels=function(F,S,b,h,j,t,YJ,DJ=0){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let EJ=VJ.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&YJ!==void 0)EJ=EJ[YJ];if(EJ){RJ.bindFramebuffer(I.FRAMEBUFFER,EJ);try{let _J=F.textures[DJ],CJ=_J.format,zJ=_J.type;if(!AJ.textureFormatReadable(CJ)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!AJ.textureTypeReadable(zJ)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(S>=0&&S<=F.width-h&&(b>=0&&b<=F.height-j)){if(F.textures.length>1)I.readBuffer(I.COLOR_ATTACHMENT0+DJ);I.readPixels(S,b,h,j,kJ.convert(CJ),kJ.convert(zJ),t)}}finally{let _J=T!==null?VJ.get(T).__webglFramebuffer:null;RJ.bindFramebuffer(I.FRAMEBUFFER,_J)}}},this.readRenderTargetPixelsAsync=async function(F,S,b,h,j,t,YJ,DJ=0){if(!(F&&F.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let EJ=VJ.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&YJ!==void 0)EJ=EJ[YJ];if(EJ)if(S>=0&&S<=F.width-h&&(b>=0&&b<=F.height-j)){RJ.bindFramebuffer(I.FRAMEBUFFER,EJ);let _J=F.textures[DJ],CJ=_J.format,zJ=_J.type;if(!AJ.textureFormatReadable(CJ))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!AJ.textureTypeReadable(zJ))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let hJ=I.createBuffer();if(I.bindBuffer(I.PIXEL_PACK_BUFFER,hJ),I.bufferData(I.PIXEL_PACK_BUFFER,t.byteLength,I.STREAM_READ),F.textures.length>1)I.readBuffer(I.COLOR_ATTACHMENT0+DJ);I.readPixels(S,b,h,j,kJ.convert(CJ),kJ.convert(zJ),0);let sJ=T!==null?VJ.get(T).__webglFramebuffer:null;RJ.bindFramebuffer(I.FRAMEBUFFER,sJ);let $0=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await t$(I,$0,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,hJ),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,t),I.deleteBuffer(hJ),I.deleteSync($0),t}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,S=null,b=0){let h=Math.pow(2,-b),j=Math.floor(F.image.width*h),t=Math.floor(F.image.height*h),YJ=S!==null?S.x:0,DJ=S!==null?S.y:0;IJ.setTexture2D(F,0),I.copyTexSubImage2D(I.TEXTURE_2D,b,0,0,YJ,DJ,j,t),RJ.unbindTexture()};let lZ=I.createFramebuffer(),uZ=I.createFramebuffer();if(this.copyTextureToTexture=function(F,S,b=null,h=null,j=0,t=null){if(t===null)if(j!==0)s8("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),t=j,j=0;else t=0;let YJ,DJ,EJ,_J,CJ,zJ,hJ,sJ,$0,rJ=F.isCompressedTexture?F.mipmaps[t]:F.image;if(b!==null)YJ=b.max.x-b.min.x,DJ=b.max.y-b.min.y,EJ=b.isBox3?b.max.z-b.min.z:1,_J=b.min.x,CJ=b.min.y,zJ=b.isBox3?b.min.z:0;else{let T0=Math.pow(2,-j);if(YJ=Math.floor(rJ.width*T0),DJ=Math.floor(rJ.height*T0),F.isDataArrayTexture)EJ=rJ.depth;else if(F.isData3DTexture)EJ=Math.floor(rJ.depth*T0);else EJ=1;_J=0,CJ=0,zJ=0}if(h!==null)hJ=h.x,sJ=h.y,$0=h.z;else hJ=0,sJ=0,$0=0;let oJ=kJ.convert(S.format),BJ=kJ.convert(S.type),J0;if(S.isData3DTexture)IJ.setTexture3D(S,0),J0=I.TEXTURE_3D;else if(S.isDataArrayTexture||S.isCompressedArrayTexture)IJ.setTexture2DArray(S,0),J0=I.TEXTURE_2D_ARRAY;else IJ.setTexture2D(S,0),J0=I.TEXTURE_2D;I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,S.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,S.unpackAlignment);let dJ=I.getParameter(I.UNPACK_ROW_LENGTH),B0=I.getParameter(I.UNPACK_IMAGE_HEIGHT),j8=I.getParameter(I.UNPACK_SKIP_PIXELS),I0=I.getParameter(I.UNPACK_SKIP_ROWS),Y9=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,rJ.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,rJ.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,_J),I.pixelStorei(I.UNPACK_SKIP_ROWS,CJ),I.pixelStorei(I.UNPACK_SKIP_IMAGES,zJ);let Q0=F.isDataArrayTexture||F.isData3DTexture,A0=S.isDataArrayTexture||S.isData3DTexture;if(F.isDepthTexture){let T0=VJ.get(F),F0=VJ.get(S),L0=VJ.get(T0.__renderTarget),T6=VJ.get(F0.__renderTarget);RJ.bindFramebuffer(I.READ_FRAMEBUFFER,L0.__webglFramebuffer),RJ.bindFramebuffer(I.DRAW_FRAMEBUFFER,T6.__webglFramebuffer);for(let O8=0;O8<EJ;O8++){if(Q0)I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,VJ.get(F).__webglTexture,j,zJ+O8),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,VJ.get(S).__webglTexture,t,$0+O8);I.blitFramebuffer(_J,CJ,YJ,DJ,hJ,sJ,YJ,DJ,I.DEPTH_BUFFER_BIT,I.NEAREST)}RJ.bindFramebuffer(I.READ_FRAMEBUFFER,null),RJ.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(j!==0||F.isRenderTargetTexture||VJ.has(F)){let T0=VJ.get(F),F0=VJ.get(S);RJ.bindFramebuffer(I.READ_FRAMEBUFFER,lZ),RJ.bindFramebuffer(I.DRAW_FRAMEBUFFER,uZ);for(let L0=0;L0<EJ;L0++){if(Q0)I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,T0.__webglTexture,j,zJ+L0);else I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,T0.__webglTexture,j);if(A0)I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,F0.__webglTexture,t,$0+L0);else I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,F0.__webglTexture,t);if(j!==0)I.blitFramebuffer(_J,CJ,YJ,DJ,hJ,sJ,YJ,DJ,I.COLOR_BUFFER_BIT,I.NEAREST);else if(A0)I.copyTexSubImage3D(J0,t,hJ,sJ,$0+L0,_J,CJ,YJ,DJ);else I.copyTexSubImage2D(J0,t,hJ,sJ,_J,CJ,YJ,DJ)}RJ.bindFramebuffer(I.READ_FRAMEBUFFER,null),RJ.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(A0)if(F.isDataTexture||F.isData3DTexture)I.texSubImage3D(J0,t,hJ,sJ,$0,YJ,DJ,EJ,oJ,BJ,rJ.data);else if(S.isCompressedArrayTexture)I.compressedTexSubImage3D(J0,t,hJ,sJ,$0,YJ,DJ,EJ,oJ,rJ.data);else I.texSubImage3D(J0,t,hJ,sJ,$0,YJ,DJ,EJ,oJ,BJ,rJ);else if(F.isDataTexture)I.texSubImage2D(I.TEXTURE_2D,t,hJ,sJ,YJ,DJ,oJ,BJ,rJ.data);else if(F.isCompressedTexture)I.compressedTexSubImage2D(I.TEXTURE_2D,t,hJ,sJ,rJ.width,rJ.height,oJ,rJ.data);else I.texSubImage2D(I.TEXTURE_2D,t,hJ,sJ,YJ,DJ,oJ,BJ,rJ);if(I.pixelStorei(I.UNPACK_ROW_LENGTH,dJ),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,B0),I.pixelStorei(I.UNPACK_SKIP_PIXELS,j8),I.pixelStorei(I.UNPACK_SKIP_ROWS,I0),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Y9),t===0&&S.generateMipmaps)I.generateMipmap(J0);RJ.unbindTexture()},this.initRenderTarget=function(F){if(VJ.get(F).__webglFramebuffer===void 0)IJ.setupRenderTarget(F)},this.initTexture=function(F){if(F.isCubeTexture)IJ.setTextureCube(F,0);else if(F.isData3DTexture)IJ.setTexture3D(F,0);else if(F.isDataArrayTexture||F.isCompressedArrayTexture)IJ.setTexture2DArray(F,0);else IJ.setTexture2D(F,0);RJ.unbindTexture()},this.resetState=function(){v=0,C=0,T=null,RJ.reset(),LJ.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return d7}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=pJ._getDrawingBufferColorSpace(J),Q.unpackColorSpace=pJ._getUnpackColorSpace()}}export{xZ as WebGLRenderer,x0 as ShaderMaterial,a7 as Scene,t7 as Points,z0 as PerspectiveCamera,c0 as BufferGeometry,C0 as BufferAttribute,r9 as AdditiveBlending};
