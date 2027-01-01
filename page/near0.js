// the cloth of every carpet without one of its own (see care in src/compose.js), and the surface `site` of the others: as it was before there were cloths, not to be changed with near.js.
// Only the turn is new: show(…, a), so far to the right, round x, y
/* The opened carpet from very near. The woven sheet lies on the graphics card; for every frame only what is seen is drawn from it,
   and from close by the wool itself appears: thin strands that lie down the carpet, carry the dye of their knot a little over its
   edge and catch the light one by one. So one can go on nearer than the sheet has pixels, and it stays clear.

   const n = near(sheet)          null where the browser cannot; the sheet may be thrown away afterwards
   n.canvas                       lies over the frame, in its size
   n.show(w, h, x, y, z, turn)    w, h: pixels of the canvas. x, y: where the corner of the carpet lies in it. z: pixels of the screen to one of the sheet
   n.end()                        gives the memory back */
const VERT = `#version 300 es
void main(){ gl_Position = vec4(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1., 0., 1.); }`;
const FRAG = `#version 300 es
precision highp float; precision highp int;
uniform sampler2D T; uniform vec2 S, O, A; uniform float Z, H, G; out vec4 c;
float hash(ivec2 q){ uint n = uint(q.x) * 1597334677u ^ uint(q.y) * 3812015801u; n = (n ^ n >> 15) * 2246822519u; n ^= n >> 13; return float(n & 65535u) / 65535.; }
float noise(vec2 p){ vec2 i = floor(p), f = p - i; f *= f * (3. - 2. * f); ivec2 q = ivec2(i);
  return mix(mix(hash(q), hash(q + ivec2(1, 0)), f.x), mix(hash(q + ivec2(0, 1)), hash(q + ivec2(1, 1)), f.x), f.y); }
// between two pixels of the sheet the dye changes over one pixel of the screen, not over the whole way
vec4 dye(vec2 p){ vec2 i = floor(p - .5), f = clamp((p - .5 - i - .5) * min(Z, 2.6) + .5, 0., 1.); return texture(T, (i + .5 + f) / S, -.5); }
void main(){
  vec2 p = (vec2(gl_FragCoord.x, H - gl_FragCoord.y) - O) / Z;
  p = vec2(p.x * A.x + p.y * A.y, p.y * A.x - p.x * A.y);
  if (p.x < 0. || p.y < 0. || p.x > S.x || p.y > S.y) { c = vec4(0.); return; }
  float near = smoothstep(1., 1.9, Z);
  if (Z <= 1.) { c = texture(T, p / S); return; }
  // strands: a wandering line down the carpet, G the size of a knot on the sheet
  vec2 k = p / G;
  float bend = (noise(k * vec2(.23, .6)) - .5) * .8 + (noise(k * vec2(.7, 1.7) + 40.) - .5) * .16;
  float x = (k.x + bend) * 8., s = floor(x), in1 = x - s, a = hash(ivec2(int(s), 7)), y = k.y * 1.25 + a * 9.;
  float tuft = floor(y), b = hash(ivec2(int(s), int(tuft) + 31)), e = hash(ivec2(int(s) + 77, int(tuft)));
  vec2 d = vec2((b - .5) * .34, (e - .5) * .42 ) * G;
  vec4 t = dye(p + d * near);
  float round1 = 1. - pow(abs(in1 - .5) * 2., 2.), fine = noise(vec2(x * 2.6, y * 5.)), tip = y - tuft;
  float l = 1. + near * ((round1 - .62) * .26 + (b - .5) * .17 + (fine - .5) * .1 - smoothstep(.72, 1., tip) * .1 * e);
  c = vec4(min(t.rgb * l, t.aaa), t.a);
}`;
export function near(sheet, knot = 4) {
  const canvas = document.createElement('canvas'), g = canvas.getContext('webgl2', { alpha: true, antialias: false, premultipliedAlpha: true });
  if (!g || Math.max(sheet.width, sheet.height) > g.getParameter(g.MAX_TEXTURE_SIZE)) return null;
  const P = g.createProgram();
  for (const [k, s] of [[g.VERTEX_SHADER, VERT], [g.FRAGMENT_SHADER, FRAG]]) { const q = g.createShader(k); g.shaderSource(q, s); g.compileShader(q); g.attachShader(P, q); }
  g.linkProgram(P);
  const end = () => g.getExtension('WEBGL_lose_context')?.loseContext();
  if (!g.getProgramParameter(P, g.LINK_STATUS)) { console.warn(g.getProgramInfoLog(P)); end(); return null; }
  g.useProgram(P);
  const at = Object.fromEntries('SOZHGA'.split('').map(n => [n, g.getUniformLocation(P, n)])), w0 = sheet.width, h0 = sheet.height;
  g.bindTexture(g.TEXTURE_2D, g.createTexture());
  g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, sheet);
  g.generateMipmap(g.TEXTURE_2D);
  g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR);
  for (const k of [g.TEXTURE_WRAP_S, g.TEXTURE_WRAP_T]) g.texParameteri(g.TEXTURE_2D, k, g.CLAMP_TO_EDGE);
  if (g.getError()) { end(); return null; }
  g.uniform2f(at.S, w0, h0);
  g.uniform1f(at.G, knot);
  return {
    canvas, width: w0, height: h0, end,
    show(w, h, x, y, z, a = 0) {
      if (canvas.width != w || canvas.height != h) { canvas.width = w; canvas.height = h; }
      g.viewport(0, 0, w, h);
      g.uniform2f(at.O, x, y);
      g.uniform1f(at.Z, z);
      g.uniform1f(at.H, h);
      g.uniform2f(at.A, Math.cos(a), Math.sin(a));
      g.drawArrays(g.TRIANGLES, 0, 3);
    },
  };
}
