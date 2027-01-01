/* The opened carpet from very near. The woven sheet lies on the graphics card; for every frame only what is seen is drawn from it,
   and from close by the wool itself appears: thin strands that lie down the carpet, carry the dye of their knot a little over its
   edge and catch the light one by one. So one can go on nearer than the sheet has pixels, and it stays clear.
   The drawing itself grows finer too: the part one looks at is drawn again, much larger, and laid over the sheet.

   const n = near(sheet)          null where the browser cannot; the sheet may be thrown away afterwards
   n.canvas                       lies over the frame, in its size
   n.show(w, h, x, y, z)          w, h: pixels of the canvas. x, y: where the corner of the carpet lies in it. z: pixels of the screen to one of the sheet
   I: instead of these two, the way from a pixel of the canvas to the sheet, for one that is turned or leans (three rows of three)
   scene: the place round it and its lights, see the shader; cloths.js makes it
   n.fine(part, x, y, f, at once)  part: a picture of what lies at x, y of the sheet, f times finer and without a pile. true: it is seen now, and comes in softly, or at once
   n.agrees(part, x, y, f)        whether it shows the same as the sheet does there: a drawing may think of something else at another size
   n.end()                        gives the memory back */
const VERT = `#version 300 es
void main(){ gl_Position = vec4(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1., 0., 1.); }`;
const FRAG = `#version 300 es
precision highp float; precision highp int;
uniform sampler2D T, U, V; uniform vec2 S; uniform mat3 I, J; uniform float X, H, R, C, D, O; uniform vec4 P, Q; uniform vec2 M, N, K, B, F; uniform vec3 G; uniform vec4 A, E; out vec4 c; float Z;
float hash(ivec2 q){ uint n = uint(q.x) * 1597334677u ^ uint(q.y) * 3812015801u; n = (n ^ n >> 15) * 2246822519u; n ^= n >> 13; return float(n & 65535u) / 65535.; }
float noise(vec2 p){ vec2 i = floor(p), f = p - i; f *= f * (3. - 2. * f); ivec2 q = ivec2(i);
  return mix(mix(hash(q), hash(q + ivec2(1, 0)), f.x), mix(hash(q + ivec2(0, 1)), hash(q + ivec2(1, 1)), f.x), f.y); }
// between two pixels of the sheet the dye changes over one pixel of the screen, not over the whole way
vec4 dye(vec2 p){ vec2 i = floor(p - .5), f = clamp((p - .5 - i - .5) * clamp(Z, 1., 2.6) + .5, 0., 1.); return textureLod(T, (i + .5 + f) / S, max(0., -log2(Z) - .5)); }
// a finer part, P: its corner and its size on the sheet, M: how much finer, and how far it has come in.
vec4 over(vec4 t, vec2 p, sampler2D F, vec4 P, vec2 M){
  vec2 q = p - P.xy, e = min(q, P.zw - q);
  if (M.y <= 0. || e.x <= 0. || e.y <= 0.) return t;
  vec4 f = textureLod(F, q / P.zw, max(0., log2(M.x / Z) - .5));
  return mix(t, f, M.y * smoothstep(0., 12., min(e.x, e.y)));
}
vec2 cloth(vec2 p){ return B.y > .5 ? vec2(p.y / K.y, p.x / K.x) : p / K; }          // across and along, in knots, also where the carpet lies on its side
float far;                                                                          // how much of single knots and threads the screen can show
/* how high the cloth stands at a place, 0 to 1. The pile: every knot is a tuft that stands a little beside its place, leans down the carpet and
   parts into hairs. A: hairs, twin heads, depth, shine. B.x: 1 kilim, 2 soumak, 3 jajim, 4 felt */
vec2 tuft;                                                                          // the middle of the knot, or of the turn of yarn, that lies on top there, in knots
float relief(vec2 p){
  vec2 k = cloth(p);
  if (B.x > 3.5) { float w = 0., z = .5; vec2 f = k * .6; for (int i = 0; i < 4; i++) { float a = noise(f * .3 + float(i) * 19.) * 9., h; vec2 v = vec2(cos(a), sin(a)); h = noise(vec2(dot(f, v) * .9, dot(f, vec2(-v.y, v.x)) * 8.) + float(i) * 31.); w += z * (1. - abs(h * 2. - 1.)); z *= .62; f *= 1.5; } return w * .75; }
  if (B.x > .5) {
    if (B.x > 2.5) k = k.yx;
    k += (vec2(noise(k * vec2(.21, .13)), noise(k * vec2(.13, .21) + 7.)) - .5) * vec2(.5, .7);      // no thread runs quite straight
    float j = floor(k.y), y = k.y - j, odd = mod(j, 2.), x, a = abs(y - .5) * 2.;
    if (B.x > 1.5 && B.x < 2.5) { x = k.x * .5 + (odd - .5) * y * .9; tuft = vec2((floor(x) + .5 - (odd - .5) * .45) * 2., j + .5); float b = abs(fract(x) - .5) * 2.; return sqrt(max(0., (1. - pow(b, 2.6)) * (1. - a * a * a))) * .9 + .1 * noise(vec2(x * 4. + y * 3., (y + j) * 8.)); }
    x = k.x * .5 + odd * .5; tuft = vec2((floor(x) + .5 - odd * .5) * 2., j + .5); if (B.x > 2.5) tuft = tuft.yx; float b = abs(fract(x) - .5) * 2.;
    return sqrt(max(0., (1. - b * b) * (1. - a * a))) * .86 + .14 * noise(vec2(k.x * 1.2 + y * 2.2, k.y * 7.));          // the twist of the yarn goes aslant
  }
  k += (vec2(noise(k * vec2(.3, .5)), noise(k * vec2(.4, .3) + 9.)) - .5) * vec2(.8, .55);
  vec2 i = floor(k); float best = 0., body = 0.; tuft = i + .5;
  for (int v = -1; v <= 1; v++) for (int u = -1; u <= 1; u++) {
    vec2 n = i + vec2(u, v); ivec2 q = ivec2(n); float a = hash(q), b = hash(q + 311), e = hash(q + 907);
    vec2 d = k - n - .5 - (vec2(a, b) - .5) * vec2(.44, .4) - vec2(0., .14);
    d.x += d.y * (e - .5) * .55 * (1. - A.y * .6);
    float two = A.y > .5 ? abs(abs(d.x) - .2) * 1.55 : abs(d.x);                     // a Turkish knot shows two heads, a Persian one
    float r = two * two * 2.7 + d.y * d.y * (d.y > 0. ? 2.5 : 1.35), h = 1. - r + (e - .5) * .26;
    if (h > best) { best = h; tuft = n + .5;
      float hair = d.x * A.x * 1.15 + sin(d.y * 4. + a * 6.) * .5 + a * 30.;
      body = (noise(vec2(hair, d.y * 2.6 + b * 40.)) - .5) * .62 + (noise(vec2(hair * 2.7, d.y * 7. + e * 50.)) - .5) * .3; }
  }
  return clamp(.16 + best * .6 + body * (.4 + .6 * smoothstep(3., 9., max(K.x, K.y) * Z / A.x * 2.)), 0., 1.);
}
// R 1: the bare drawing, no wool is grown on it. R 2: pile() lies on it. R 3: every knot a flat square of its one dye
bool onit(vec2 p){ return p.x >= 0. && p.y >= 0. && p.x <= S.x && p.y <= S.y; }
/* how high the carpet stands at a place, before its pile is looked at, 0 to 1 of C. Fringes and the woven ends lie flat on the floor (F: how much of the sheet
   they take at both ends), the pile rises from them in a soft slope, and the sides are bound: a round cord of wool, G.x wide. G.y 1: a piece cut out, with upright sides */
float cord(float e){ return G.y > .5 ? 0. : 1. - smoothstep(G.x * .92, G.x * 1.08, e); }
float stands(vec2 p){
  vec2 q = B.y > .5 ? vec2(S.y - p.y, p.x) : p, W = B.y > .5 ? S.yx : S;
  float e = min(q.x, W.x - q.x) - G.z, a = min(q.y - F.x * W.y, W.y * (1. - F.y) - q.y), flat_ = B.x > .5 ? .45 : .16;
  if (G.y > .5) { float r = C * .16, v = clamp(1. - min(min(q.x, W.x - q.x), min(q.y, W.y - q.y)) / r, 0., 1.); return 1. - .2 * v * v; }
  if (a < 0.) return .07;
  float v = 1. - clamp(a / (C * .62), 0., 1.), end = mix(flat_, 1., sqrt(max(0., 1. - v * v)));
  float u = clamp(e / G.x, 0., 1.) * 2. - 1., round_ = .12 + .66 * sqrt(max(0., 1. - u * u)), w = 1. - clamp((e - G.x) / (C * .4), 0., 1.), up = mix(.5, 1., sqrt(max(0., 1. - w * w)));
  return min(end, e < G.x ? round_ : up);
}
// and with the tufts of the pile, or the turns of the yarn round the cord
float tall(vec2 p, float dip){
  float s = stands(p); vec2 q = B.y > .5 ? vec2(S.y - p.y, p.x) : p; float W = B.y > .5 ? S.y : S.x, e = min(q.x, W - q.x) - G.z, a = B.y > .5 ? p.x / S.x : p.y / S.y;
  if (a < F.x || a > 1. - F.y) return s;
  if (G.y < .5 && e < G.x) { float t = q.y / (K.x * .42) + e / G.x * .7 + noise(vec2(q.y / K.x * .6, e / G.x)) * .9; return s - dip * .3 * pow(abs(fract(t) - .5) * 2., 2.) ; }
  return s - dip * s * (1. - relief(p));
}
/* A knot is tied of one yarn, and so is a turn of weft: all its hairs have one dye, the one the drawing asks for under it. Where two dyes meet there the
   knot takes one of them: the darker from a third of its place on, or the thin outlines would be lost between the knots */
vec4 spot(vec2 p){
  float l = log2(min(K.x, K.y) / 12.); vec2 q = p - P.xy; if (M.y > .5 && min(q.x, q.y) > 0. && q.x < P.z && q.y < P.w) return textureLod(U, q / P.zw, max(0., l + log2(M.x)));
  q = p - Q.xy; if (N.y > .5 && min(q.x, q.y) > 0. && q.x < Q.z && q.y < Q.w) return textureLod(V, q / Q.zw, max(0., l + log2(N.x)));
  return textureLod(T, p / S, max(0., l));
}
vec4 yarn(vec2 k){
  vec2 c = B.y > .5 ? vec2(k.y * K.x, k.x * K.y) : k * K; vec4 t[9], lo, hi; float w[9], a = 9., b = -9.;
  for (int i = 0; i < 9; i++) { t[i] = spot(clamp(c + (vec2(i % 3, i / 3) - 1.) * .32 * K, vec2(1.), S - 1.)); w[i] = dot(t[i].rgb, vec3(.3, .55, .15)) + (1. - t[i].a) * 4.; if (w[i] < a) { a = w[i]; lo = t[i]; } if (w[i] > b) { b = w[i]; hi = t[i]; } }
  if (b - a < .06 || b > 2.) return t[4];
  int n = 0; for (int i = 0; i < 9; i++) if (w[i] < (a + b) * .5) n++; return n > 2 ? lo : hi;
}
/* the plain pile of the page's own pieces: weave of loom.js, step by step, for the pixels of the screen. Its knots keep their size there, 1.35 CSS pixels,
   however near one comes, and lie fast on the corner of the carpet. O: device pixels to one of CSS */
vec4 clean(vec2 p){ return over(over(dye(p), p, V, Q, N), p, U, P, M); }
float wave(float t, float n){ float i = floor(t), q = t - i; return mix(hash(ivec2(int(i), int(n))), hash(ivec2(int(i) + 1, int(n))), q * q * (3. - 2. * q)) * 2. - 1.; }
vec4 pile(vec2 p){
  float kn = max(2., floor(1.35 * O + .5)), fz = max(1., floor(.6 * O + .5)), u = kn / O, rel = max(1., floor(.8 * O + .5));
  bool straight = abs(I[0][1]) + abs(I[1][0]) < 1e-9; vec2 x = straight ? vec2(-I[2][0] / I[0][0], -I[2][1] / I[1][1]) : vec2(0.);
  ivec2 q = straight ? ivec2(gl_FragCoord.x, H - gl_FragCoord.y) - ivec2(floor(x + .5)) : ivec2(floor(p * Z)), n = ivec2(floor(vec2(q) / kn)), in_ = q - n * int(kn);
  float j = float(n.y), e = hash(n), r0 = 1. + wave(j * .03 * u, 901.) * .06 + wave(j * .24 * u, 902.) * .028 + (hash(ivec2(n.y, 903)) - .5) * .03, ww = wave(j * .021 * u, 904.) * .03;
  vec2 l = vec2(n * int(kn)) / (vec2(170., 62.) * O); l.y += .5 + .45 * sin(l.x * 1.7);
  float N1 = r0 * (1. + .065 * (noise(l + 50.) * 2. - 1.)) * (.94 + .12 * e), a = hash(n + 1311), b = hash(n + 2711);
  vec2 go = vec2(a < .25 ? fz : a < .5 ? -fz : 0., b < .25 ? fz : b < .5 ? -fz : 0.);
  vec4 s = clean(p), t = clean(p + go / Z), up = clean(p - vec2(1., rel) / Z); if (t.a < .98) t = s;      // half its own colour, half a neighbour's
  s = mix(s, t, .5); float v = (float(in_.y) + .5) / kn, d = up.a < .03 ? .05 : clamp(dot(s.rgb - up.rgb, vec3(1., 2., 1.)) * 255. * .00022, -.1, .07);
  float m = N1 * (1.045 - .1365 * v * v - (in_.x == int(kn) - 1 ? .035 : 0.)) + d + (hash(q + 77) - .5) * .041;
  return vec4(min(s.rgb * m * vec3(1. + ww, 1., 1. - ww), s.aaa), s.a);
}
/* the place the carpet is in, and its lights. scene 0: none of it, daylight as ever; 1: the lights only; 2: a plain floor; 3: a room, the carpet on its floor; 4: on a wall.
   All in pixels of the sheet, UC to a centimetre; the third way is up from the carpet. eye, ray: where one stands and how the look goes through a pixel.
   b0, b1: the corners of the room. sunD, sunC: to the sun, and its colour; win: the window the sun comes through. lp: a lamp and its strength, lc its colour, la where a spot points and how wide */
uniform int scene, LN, wood; uniform float UC; uniform vec3 eye, b0, b1, sunD, sunC, amb, wallC, sky; uniform mat3 ray; uniform vec4 win, lp[8], la[8]; uniform vec3 lc[8];
float inside(vec2 q, vec4 w, float s){ vec2 a = smoothstep(w.xz - s, w.xz + s, q) * (1. - smoothstep(w.yw - s, w.yw + s, q)); vec2 m = abs(q - (w.xz + w.yw) * .5); return a.x * a.y * smoothstep(2.2 * UC - s, 2.2 * UC + s, min(m.x, m.y)); }
float sunny(vec3 p){ if (scene < 3) return 1.; float t = scene == 3 ? (b0.y - p.y) / sunD.y : (b0.x - p.x) / sunD.x; if (t < 0.) return 0.; vec3 q = p + sunD * t; return inside(scene == 3 ? q.xz : vec2(q.z, b1.y - q.y), win, UC * 1.2 + t * .012); }
vec3 main_;                                                                          // from where the strongest light comes, for the shadows
vec3 lights(vec3 p, vec3 n){
  vec3 s = sunC * sunny(p), all = amb + s * max(0., dot(n, sunD)); float best = dot(s, vec3(.3, .6, .1)) * .9 + .001; main_ = sunD;
  for (int i = 0; i < LN; i++) { vec3 v = lp[i].xyz - p; float d = length(v), r = UC * 130.; v /= d; float a = lp[i].w * r * r / (r * r * .3 + d * d); if (la[i].w > -1.) a *= smoothstep(la[i].w - .05, la[i].w + .07, dot(-v, la[i].xyz)) * 1.5; float e = a * max(0., dot(n, v)); all += lc[i] * e; if (e > best) { best = e; main_ = v; } }
  return pow(all, vec3(.66));                                                        // the eye gets used to the dark: what falls off fast looks even
}
vec3 soft(vec3 l){ float m = max(l.r, max(l.g, l.b)); return m > .85 ? l * ((.85 + .55 * (1. - exp(-(m - .85) * .9))) / m) : l; }
vec4 place(vec2 at){
  vec3 o = eye, v = ray * vec3(at, 1.), n, p; float t;
  if (scene == 2) { if (v.z > -1e-6) return vec4(0.); t = -o.z / v.z; n = vec3(0., 0., 1.); }
  else { vec3 a = mix(b0, b1, step(0., v)), k = (a - o) / (v + vec3(1e-7)); t = min(k.x, min(k.y, k.z)); n = t == k.x ? vec3(-sign(v.x), 0., 0.) : t == k.y ? vec3(0., -sign(v.y), 0.) : vec3(0., 0., -sign(v.z)); }
  p = o + v * t; vec3 e = vec3(UC * .01); if (scene > 2 && (n.z < -.5 || any(lessThan(p, b0 - e)) || any(greaterThan(p, b1 + e)))) return vec4(0.);
  bool wall4 = scene == 4; float up = wall4 ? b1.y - p.y : p.z, fine = t * length(ray[0]) / UC;
  bool ground = scene == 2 || (wall4 ? n.y < -.5 : n.z > .5); vec3 col; float shine = 0.;
  if (ground) { vec2 q = (wall4 ? p.xz : p.xy) / UC;
    if (wood > 0 && scene > 1) { float w = 14., i = floor(q.x / w), y = q.y + hash(ivec2(int(i), 3)) * 160., j = floor(y / 160.), h = hash(ivec2(int(i), int(j) + 50)), f = abs(fract(q.x / w) - .5) * w, g = abs(fract(y / 160.) - .5) * 160.;
      float grain = noise(vec2(q.x * 1.7 + h * 90., y * .05)) * .5 + noise(vec2(q.x * 5. + h * 40., y * .16)) * .3 * smoothstep(1.2, .2, fine) + noise(vec2(q.x * .5 + h * 20. + noise(vec2(y * .03, h * 9.)) * 2., y * .02)) * .4;
      grain += (noise(vec2(q.x * 24. + h * 70. + noise(vec2(q.x * 2., y * .2)) * 3., y * .9)) - .5) * .34 * smoothstep(.09, .02, fine) + (noise(vec2(q.x * 60., y * 3.)) - .5) * .2 * smoothstep(.03, .008, fine);
      col = (wood == 1 ? vec3(.66, .49, .33) : vec3(.34, .215, .145)) * (.78 + .22 * h + .26 * (grain - .5)); float line = max(smoothstep(.16 + fine * .6, 0., w * .5 - f), smoothstep(.16 + fine * .6, 0., 80. - g)); col *= 1. - line * .5 * min(1., .3 / max(fine, .01)); }
    else { col = vec3(.70, .69, .675) * (.985 + .03 * noise(q * .05)) * (1. + (noise(q * 3.) - .5) * .03 * smoothstep(.8, .1, fine)); } }
  else { vec2 q = n.x != 0. ? p.yz : p.xz; col = wallC * (1. + (noise(q / UC * .7) - .5) * .018); if (up < UC * 9.) col = vec3(.9, .88, .85) * (up > UC * 8.5 ? .8 : 1.); if (wall4 && n.y > .5) col = vec3(.93);
    bool w = scene == 3 ? n.y > .5 : n.x > .5; vec2 k = scene == 3 ? p.xz : vec2(p.z, up);
    if (w) { float f = inside(k, win, UC * .3), around = inside(k, win + vec4(-7., 7., -7., 7.) * UC, UC * .3); vec2 m = smoothstep(win.xz - UC * 7.6, win.xz - UC * 6.8, k) * (1. - smoothstep(win.yw + UC * 6.8, win.yw + UC * 7.6, k)); if (f > .01) return vec4(mix(vec3(.9), sky * (.86 + .24 * (k.y - win.z) / (win.w - win.z)), f), 1.); if (m.x * m.y > .5) col = vec3(.93, .92, .9); } }
  vec3 l = lights(p, n); float ao = 1., r = UC * 26.;
  if (scene > 2) { vec3 x = min(p - b0, b1 - p); if (n.x == 0.) ao *= 1. - .3 * exp(-x.x / r); if (n.y == 0.) ao *= 1. - .3 * exp(-(wall4 ? b1.y - p.y : x.y) / r); if (n.z == 0.) ao *= 1. - .3 * exp(-(p.z - b0.z) / r); }
  if (n.z > .5) { vec2 q = p.xy + normalize(main_.xy + vec2(1e-4)) * C * min(2.2, length(main_.xy) / max(main_.z, .2)) * .5; vec2 w = min(q, S - q); w = vec2(min(q.x, S.x - q.x), min(q.y - F.x * S.y, S.y * (1. - F.y) - q.y)); ao *= 1. - .5 * smoothstep(-C * 2., C * .8, min(w.x, w.y)); }
  return vec4(min(vec3(1.), col * soft(l) * ao), 1.);
}
void main(){
  vec3 g = vec3(gl_FragCoord.x, H - gl_FragCoord.y, 1.), a3 = I * g, b3 = J * g;
  if (a3.z <= 0. || b3.z <= 0.) { c = scene > 1 ? place(g.xy) : vec4(0.); return; }
  vec2 top = a3.xy / a3.z, low = b3.xy / b3.z;
  Z = X; if (abs(I[0][2]) + abs(I[1][2]) > 1e-9) Z = 1. / max(length(dFdx(top)), length(dFdy(top)) * .7);      // a leaning sheet is farther away at its far end
  // the look goes down from the tips of the pile to the floor, and stops where it meets the carpet
  vec2 go = low - top, p = top; float h = 1., side = 0., len = length(go) * Z; bool hit = false; vec4 t0;
  int n = int(clamp(len * 1.3, 1., 44.)); float knot = min(K.x, K.y); far = R > .5 ? 0. : smoothstep(2.2, 7., knot * Z);
  float dip = B.x > .5 ? min(.5, knot * .3 / C) : min(.34, knot * .42 / C); dip *= far; float last = 1.;
  for (int i = 0; i <= n; i++) {
    h = n == 1 ? 1. : 1. - float(i) / float(n); if (n == 1 && i == 1) break;
    p = top + go * (1. - h);
    bool in_ = onit(p) && textureLod(T, p / S, max(0., -log2(Z) - .5)).a >= .3;
    if (in_ && (n == 1 || h <= tall(p, dip) + .001)) {
      hit = true;
      if (n > 1) {                             // between the last two steps: the very place
        float lo = h, hi = last; for (int j = 0; j < 6; j++) { float m = (lo + hi) * .5; vec2 r = top + go * (1. - m); if (onit(r) && m <= tall(r, dip)) lo = m; else hi = m; }
        h = lo; p = top + go * (1. - h); side = G.y > .5 ? max(0., tall(p, dip) - h - .02) : 0.;
      }
      break;
    }
    last = h;
  }
  vec3 lamp = vec3(E.xy, 0.);
  if (!hit && scene > 1) { c = place(g.xy); return; }
  if (!hit) {                               // the floor, with the shadow of the carpet on it
    vec2 q = (low + (E.w > .5 ? normalize(low - E.xy) * -C * .5 : vec2(-.6, -.8) * C * .4)); vec2 e = min(q, S - q); e.y = min(q.y - F.x * S.y, S.y * (1. - F.y) - q.y); float d = min(e.x, e.y);
    c = vec4(0., 0., 0., D * .36 * smoothstep(-C * 2.2, C * .6, d)); return;
  }
  if (R > 2.5) { vec2 k = cloth(p), e = abs(fract(k) - .5); c = yarn(floor(k) + .5); c.rgb *= (1. + (hash(ivec2(floor(k)) + 1907) - .5) * .09) * (max(e.x, e.y) > .5 - .6 / (Z * min(K.x, K.y)) ? .82 : 1.); return; }
  if (R > 1.5) { c = pile(p); return; }
  // the dye. Every hair brings the colour of its knot a little over the edge
  float near = R > .5 ? 0. : smoothstep(.9, 2., Z) * step(B.x, .5); vec2 k = cloth(p);
  float hs = floor(k.x * A.x + noise(k * vec2(.7, 1.7)) * 3.), ht = floor(k.y * 1.6 + hash(ivec2(int(hs), 7)) * 9.), b = hash(ivec2(int(hs), int(ht) + 31)), e = hash(ivec2(int(hs) + 77, int(ht)));
  vec2 d = vec2((b - .5) * .09, (e - .5) * .15); d = (B.y > .5 ? d.yx : d) * K * near;
  vec4 t = dye(p + d); vec2 o = p + d * .5; t = over(over(t, o, V, Q, N), o, U, P, M);
  float me = relief(p), al0 = B.y > .5 ? p.x / S.x : p.y / S.y, as = (B.y > .5 ? min(p.y, S.y - p.y) : min(p.x, S.x - p.x)) - G.z, one = R > .5 || B.x > 3.5 || al0 < F.x || al0 > 1. - F.y || G.y < .5 && as < G.x ? 0. : smoothstep(1.3, 3., knot * Z); vec2 mine = tuft;
  if (one > 0.) { vec4 y = yarn(mine); if (y.a > .5) { y.rgb *= 1. + (hash(ivec2(mine) + 1907) - .5) * .09; t = mix(t, y * t.a / y.a, one); } }
  if (t.a < .004) { c = scene > 1 ? place(g.xy) : vec4(0.); return; }
  vec3 col = t.rgb / max(t.a, .01);
  // light: a slope towards the lamp is bright, one turned away dark. E: where the lamp stands over the sheet and how high; w 0: daylight from above on the left
  bool lit = E.w > .5; vec3 L = lit ? vec3(E.xy - p, E.z) : vec3(-.42, -.52, .82); vec3 tint = vec3(1.), sum = vec3(0.); if (scene > 0) { sum = lights(vec3(p, h * C), vec3(0., 0., 1.)); L = main_; } float away = length(L); L /= away;
  float along = B.y > .5 ? p.x / S.x : p.y / S.y, wide = (B.y > .5 ? min(p.y, S.y - p.y) : min(p.x, S.x - p.x)) - G.z, fringe = step(along, F.x) + step(1. - F.y, along), bound = cord(wide) * (1. - fringe), st = max(knot * .07, .6 / Z);
  float up = knot * .42 * min(A.z, 1. + (A.z - 1.) * .4) * far * (1. - fringe) * (1. - bound) * (B.x > .5 ? .55 : 1.);
  vec2 sl = far > .01 ? vec2(relief(p + vec2(st, 0.)) - me, relief(p + vec2(0., st)) - me) / st * up : vec2(0.);
  sl /= 1. + .28 * length(sl);
  // the slope of the carpet itself, at its ends and sides, and the turns of the yarn round the cord
  if (wide < G.x * 1.1 + C || min(along - F.x, 1. - F.y - along) * max(S.x, S.y) < C) { float o = max(C * .05, .8 / Z), v = bound * .3 * far; vec2 w = vec2(tall(p + vec2(o, 0.), v) - tall(p - vec2(o, 0.), v), tall(p + vec2(0., o), v) - tall(p - vec2(0., o), v)) * C / (2. * o); w *= (1. - fringe); sl += w * min(1., 1.6 / max(length(w), .01)) * (n == 1 ? .55 : 1.); }
  vec3 nn = normalize(vec3(-sl, 1.));
  float flatl = lit ? .34 + .72 * L.z : 1., diff = lit ? .44 + .8 * max(0., dot(nn, L)) : .40 + .60 * max(0., dot(nn, L)) / .775;
  if (scene > 0) { sum = soft(lights(vec3(p, h * C), nn)); diff = max(.001, dot(sum, vec3(.3, .6, .1))); tint = sum / diff; }
  // what stands between a place and the lamp throws a shadow
  float sh = 0.; if (far > .05 && fringe < .5) for (int i = 1; i <= 4; i++) { float q = float(i) * .22; sh = max(sh, relief(p + L.xy / max(L.z, .18) * up * q * .8) - me - q * .8); }
  float light = mix(1., diff, 1.) * (1. - sh * .6 * far) * mix(1., .86 + .36 * me, far * (B.x > .5 ? .8 : 1.));
  if (lit) light *= 1.24 / (1. + pow(away / (max(S.x, S.y) * .62), 2.) * .8);
  if (lit && light > .85) light = .85 + (light - .85) * .42;       // no dye burns out under the lamp
  // the nap lies down the carpet: seen against the light it is pale, along it deep. Silk far more than wool
  vec2 nap = B.y > .5 ? vec2(-1., 0.) : vec2(0., 1.); float shine = A.w * step(B.x, .5) + .25;
  if (R < .5) light *= 1. + (lit ? -dot(L.xy, nap) * .16 * shine : 0.) + shine * (noise(k * vec2(.045, .02)) - .5) * .07;
  vec3 fib = normalize(vec3(nap * .8 - sl * .25, .75)), hv = normalize(L + vec3(0., (I[1][2] != 0. ? .5 : 0.), 1.)); float td = dot(fib, hv), spec = pow(sqrt(max(0., 1. - td * td)), 9.) * shine * (lit ? .11 : .035) * (.55 + .9 * b * near + .2);
  // a piece cut out, seen from its side: yarn standing upright above, the knotted ground below. Of a whole carpet the low places are darker
  if (side > 0.) { float s0 = B.x > .5 ? (k.x + k.y) : (abs(go.x) > 0. && (p.x < 2. || p.x > S.x - 2.) ? k.y : k.x), v = h / stands(p), y = floor(s0 * A.x * .8), w = fract(s0 * A.x * .8) - .5 + (noise(vec2(y * 7., v * 4.)) - .5) * .5;
    light = (lit ? .52 : .6) * (.55 + .5 * v) * (1. - 1.3 * w * w) * (.86 + .28 * hash(ivec2(int(y), 5)));
    if (B.x < .5 && v < .3) { col = mix(vec3(.80, .74, .62), col, .15); light *= .9 - .5 * pow(abs(fract(s0) - .5) * 2., 3.); } }
  else if (n > 1 && fringe < .5) light *= mix(.62, 1., smoothstep(0., .8, h / max(.2, 1. - dip)));
  light *= 1. + (b - .5) * .1 * near * far + (1. - far) * near * (b - .5) * .12;
  if (R > .5) { spec = 0.; if (n == 1) light = 1.; }
  if (R > .5 && scene > 0 && n == 1) light = diff;
  col = (col * light + spec * vec3(1., .96, .88)) * tint;
  float al = t.a; if (n == 1) { vec2 q = min(p, S - p) * Z; al *= clamp(min(q.x, q.y) + .5, 0., 1.); }
  c = vec4(clamp(col, 0., 1.) * al, al);
  if (scene > 1 && al < .998) c += place(g.xy) * (1. - al);
}`;
/* wool: how the real carpet is made, from the plan of the design (src/compose.js): rows and across, the number of knots along and across;
   strands, twin, deep, shine as above. Left out, knots of an 1100th of the length */
export function near(sheet, knot = 4, wool) {
  const canvas = document.createElement('canvas'), g = canvas.getContext('webgl2', { alpha: true, antialias: false, premultipliedAlpha: true });
  if (!g || Math.max(sheet.width, sheet.height) > g.getParameter(g.MAX_TEXTURE_SIZE)) return null;
  const P = g.createProgram();
  for (const [k, s] of [[g.VERTEX_SHADER, VERT], [g.FRAGMENT_SHADER, FRAG]]) { const q = g.createShader(k); g.shaderSource(q, s); g.compileShader(q); g.attachShader(P, q); }
  g.linkProgram(P);
  const end = () => g.getExtension('WEBGL_lose_context')?.loseContext();
  if (!g.getProgramParameter(P, g.LINK_STATUS)) { console.warn(g.getProgramInfoLog(P)); end(); return null; }
  g.useProgram(P);
  const at = Object.fromEntries([...'SIJXHKAPQMNUVBEFRCDGO', 'scene', 'LN', 'wood', 'UC', 'eye', 'b0', 'b1', 'sunD', 'sunC', 'amb', 'wallC', 'sky', 'ray', 'win', 'lp', 'lc', 'la'].map(n => [n, g.getUniformLocation(P, n)])), w0 = sheet.width, h0 = sheet.height;
  const lay = (unit, picture) => {
    const t = g.createTexture();
    g.activeTexture(g.TEXTURE0 + unit);
    g.bindTexture(g.TEXTURE_2D, t);
    g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, picture);
    g.generateMipmap(g.TEXTURE_2D);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR);
    for (const k of [g.TEXTURE_WRAP_S, g.TEXTURE_WRAP_T]) g.texParameteri(g.TEXTURE_2D, k, g.CLAMP_TO_EDGE);
    return t;
  };
  g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  lay(0, sheet);
  if (g.getError()) { end(); return null; }
  g.uniform2f(at.S, w0, h0);
  const lies = w0 > h0;
  let thick = 0;
  const weave = wool => {
  g.uniform2f(at.K, wool ? w0 / (lies ? wool.rows : wool.across) : knot, wool ? h0 / (lies ? wool.across : wool.rows) : knot);
  g.uniform2f(at.F, ...wool?.web || wool?.ends || [0, 0]);
  // how thick the carpet is, in pixels of the sheet: about 7 mm with a pile of common depth, 3 without; and how wide the cord along its sides
  const cm = Math.max(w0, h0) / (wool?.cm?.[0] || 200);
  thick = (wool?.high ? wool.high : wool?.cloth ? wool.cloth == 4 ? .7 : .28 : .22 + .45 * (wool?.deep || 1)) * cm;
  g.uniform1f(at.C, thick);
  g.uniform3f(at.G, wool?.cord ? wool.cord * Math.min(w0, h0) : Math.max(thick * .7, .5 * cm), wool?.cut ? 1 : 0, (wool?.margin || 0) * Math.min(w0, h0));
  g.uniform2f(at.B, wool?.cloth || 0, lies ? 1 : 0);
  g.uniform4f(at.A, wool?.strands || 8, wool?.twin || 0, wool?.deep || 1, wool?.shine || 0);
  };
  weave(wool);
  g.uniform1i(at.U, 1);
  g.uniform1i(at.V, 2);
  // a small copy, to hold the finer parts against
  const small = document.createElement('canvas'), q = Math.min(1, 1440 / Math.max(w0, h0)), read = { willReadFrequently: true };
  small.width = w0 * q;
  small.height = h0 * q;
  small.getContext('2d', read).drawImage(sheet, 0, 0, small.width, small.height);
  let now = null, old = null;
  const agrees = (part, x, y, f) => {
    const w = Math.max(1, Math.min(96, Math.round(part.width / f * q))), h = Math.max(1, Math.round(w * part.height / part.width)), n = 8,      // never finer than the small copy: from very near it knows only blurred edges
      pix = (c, ...a) => {
      const k = document.createElement('canvas');
      k.width = w;
      k.height = h;
      const b = k.getContext('2d', read);
      b.imageSmoothingQuality = 'high';
      b.drawImage(c, ...a, 0, 0, w, h);
      return b.getImageData(0, 0, w, h).data;
    };
    const a = pix(small, x * q, y * q, part.width / f * q, part.height / f * q), b = pix(part, 0, 0, part.width, part.height);
    for (let j = 0; j + n <= h; j += n) for (let i = 0; i + n <= w; i += n) {
      let d = [0, 0, 0];
      for (let v = j; v < j + n; v++) for (let u = i; u < i + n; u++) for (const k of [0, 1, 2]) d[k] += a[(v * w + u) * 4 + k] - b[(v * w + u) * 4 + k];
      if (Math.max(...d.map(Math.abs)) / n / n > 44) return false;
    }
    return true;
  };
  return {
    agrees,
    fine(part, x, y, f, once) {
      if (old) g.deleteTexture(old.t);
      old = now;
      if (old) { g.activeTexture(g.TEXTURE2); g.bindTexture(g.TEXTURE_2D, old.t); }
      now = { t: lay(1, part), at: [x, y, part.width / f, part.height / f], f, since: once ? -1e9 : performance.now() };
      return !g.getError();
    },
    canvas, width: w0, height: h0, get thick() { return thick; }, weave, end,
    show(w, h, x, y, z, I = [[1 / z, 0, -x / z], [0, 1 / z, -y / z], [0, 0, 1]], J = I, { lamp, bare = 0, shade = 0, d = 1, scene } = {}) {
      if (canvas.width != w || canvas.height != h) { canvas.width = w; canvas.height = h; }
      g.viewport(0, 0, w, h);
      g.uniformMatrix3fv(at.I, true, I.flat());
      g.uniformMatrix3fv(at.J, true, J.flat());
      g.uniform4f(at.E, ...lamp || [0, 0, 1], lamp ? 1 : 0);
      g.uniform1i(at.scene, scene?.kind || 0);
      if (scene) {
        const l = scene.lights.slice(0, 8);
        g.uniform1i(at.LN, l.length); g.uniform1i(at.wood, scene.wood || 0); g.uniform1f(at.UC, scene.cm);
        for (const k of ['eye', 'b0', 'b1', 'sunD', 'sunC', 'amb', 'wallC', 'sky']) if (scene[k]) g.uniform3f(at[k], ...scene[k]);
        if (scene.ray) g.uniformMatrix3fv(at.ray, true, scene.ray.flat());
        if (scene.win) g.uniform4f(at.win, ...scene.win);
        if (l.length) { g.uniform4fv(at.lp, l.flatMap(l => [...l.at, l.strong])); g.uniform3fv(at.lc, l.flatMap(l => l.dye)); g.uniform4fv(at.la, l.flatMap(l => l.to || [0, 0, -1, -2])); }
      }
      g.uniform1f(at.R, bare);
      g.uniform1f(at.O, d);
      g.uniform1f(at.D, shade);
      g.uniform1f(at.X, z);
      g.uniform1f(at.H, h);
      // the older part stays under the newer one
      const come = now ? Math.min(1, (performance.now() - now.since) / 260) : 0;
      for (const [n, P, M, a] of [[now, 'P', 'M', come], [old, 'Q', 'N', 1]]) { g.uniform4f(at[P], ...n?.at || [0, 0, 1, 1]); g.uniform2f(at[M], n?.f || 1, n ? a : 0); }
      g.drawArrays(g.TRIANGLES, 0, 3);
      return come < 1 && !!now;                 // another frame is wanted
    },
  };
}
