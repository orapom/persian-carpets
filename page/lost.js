/* 404.html: the carpet beside the words is woven here, like every other one */
const box = document.querySelector('.pc'), { id, school, v } = box.dataset, r = box.getBoundingClientRect();
const hand = new Worker(new URL('worker.js', import.meta.url), { type: 'module' });
hand.onmessage = ({ data: [, x] }) => {
  hand.terminate();
  if (typeof x == 'string') return console.warn(x);
  const c = document.createElement('canvas');
  c.width = x.width;
  c.height = x.height;
  c.getContext('bitmaprenderer').transferFromImageBitmap(x);
  box.append(c);
  box.classList.add('seen');
};
hand.postMessage([1, { id, school, v: +v, wall: 1, w: Math.ceil(r.width), h: Math.ceil(r.height), d: Math.min(2, devicePixelRatio || 1) }]);
