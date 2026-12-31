/* Draws beside the page, so that the page itself never waits. It is sent [number, job, quality] and answers [number, picture]:
   a JPEG of that quality, or bare pixels where none is asked for. */
self.document = { createElement: () => new OffscreenCanvas(1, 1) };          // the loom asks a document for its canvases
const ready = import('./draw.js');

onmessage = async e => {
  const [n, job, type, quality] = e.data;
  let x = null;
  try {
    const it = await (await ready).start(job);
    let r;
    while (!(r = it.next()).done);
    x = type ? await r.value.convertToBlob({ type, quality }) : r.value.transferToImageBitmap();
  } catch (err) {
    x = String(err && err.stack || err);
  }
  postMessage([n, x], x instanceof ImageBitmap ? [x] : []);
};
