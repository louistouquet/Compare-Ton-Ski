import type { Conditions } from '../physics/compare';
import { computeResult } from './profile-data';

self.onmessage = ({ data }: MessageEvent<Conditions>) => {
  self.postMessage(computeResult(data));
};
