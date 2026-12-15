import {prepare} from '../entry-v1.js';

self.postMessage({stage:'WebGPU 已就绪，正在加载预览程序…'});
await prepare();

const read = self.fetch.bind(self);
const stages = [
  [/scene64\.gzbin$/, '正在下载 64³ 雕刻场景…'],
  [/gem-preview\.gzbin$/, '正在下载玉肉细节…'],
  [/\/random\/window-case\/(?:mesh-|WebCrackGeometry-)/, '正在下载石形网格与包络…'],
  [/RF_WindowSpeciesVolume-preview\.gzbin$/, '正在下载 64³ 飘花体…'],
  [/R2FineDepth-preview\.gzbin$/, '正在下载打磨细节…']
];
self.fetch = (input, options) => {
  const url = new URL(input instanceof Request ? input.url : input, self.location.href);
  const stage = stages.find(([pattern]) => pattern.test(url.pathname));
  if (stage) self.postMessage({stage:stage[1]});
  return read(input, options);
};
self.postMessage({stage:'正在读取低清预览资源…'});
