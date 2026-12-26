import { landmarkMeta } from "./landmarks";
import { milestones } from "./milestones";

export type PathPoint = [number, number, number];

const START: PathPoint = [0, 0, 12];
export const START_GATE_Z = START[2] - 2.3;
export function isSmallStation(id: string) {
  return landmarkMeta[id]?.kind === "checkpoint";
}
export function stationClearance(id: string) {
  return isSmallStation(id) ? 0 : id === "store" ? 4.8 : 4.2;
}
const FINISH: PathPoint = [0, 0, -225];

export const FINISH_POSITION: PathPoint = [0, 0, -221];
export const MINOR_LEARNING_POSITION: PathPoint = [-4, 0, -67];
export const VIDEO_LEARNING_POSITION: PathPoint = [-3.6, 0, -87];

export const PATH_POINTS: PathPoint[] = [
  START,
  ...milestones.map(({ position }) => position),
  FINISH,
];
