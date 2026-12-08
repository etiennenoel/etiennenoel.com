import { LisetteAisleMeta } from './lisette-aisle-meta.interface';
import { LisetteItem } from './lisette-item.interface';

export interface LisetteAisleGroup {
  name: string;
  meta: LisetteAisleMeta;
  items: LisetteItem[];
}
