
import { Shape } from './types';

export const GRID_SIZE = 8;

export const PIECE_COLORS = [
  '#135bec', // primary
  '#f59e0b', // warning
  '#07883b', // success
  '#ef4444', // red
  '#a855f7', // purple
  '#b45309', // wood
];

export const SHAPES: Shape[] = [
  { id: '1x1', matrix: [[true]], color: '' },
  { id: '1x2', matrix: [[true, true]], color: '' },
  { id: '1x3', matrix: [[true, true, true]], color: '' },
  { id: '1x4', matrix: [[true, true, true, true]], color: '' },
  { id: '2x2', matrix: [[true, true], [true, true]], color: '' },
  { id: 'L3', matrix: [[true, false], [true, true]], color: '' },
  { id: 'L3R', matrix: [[false, true], [true, true]], color: '' },
  { id: 'L5', matrix: [[true, false], [true, false], [true, true]], color: '' },
  { id: 'I2v', matrix: [[true], [true]], color: '' },
  { id: 'I3v', matrix: [[true], [true], [true]], color: '' },
  { id: 'T', matrix: [[true, true, true], [false, true, false]], color: '' },
];

export const LEADERBOARD_DATA = [
  { id: 1, name: "PuzzleMaster99", score: 2150200, league: "Grand Master", rank: 1, avatar: "https://picsum.photos/seed/1/100/100" },
  { id: 2, name: "BlockQueen", score: 1824400, league: "Grand Master", rank: 2, avatar: "https://picsum.photos/seed/2/100/100" },
  { id: 3, name: "LogicLord", score: 1790050, league: "Grand Master", rank: 3, avatar: "https://picsum.photos/seed/3/100/100" },
  { id: 4, name: "AlexSolver", score: 1150200, league: "Master League", rank: 4, avatar: "https://picsum.photos/seed/4/100/100" },
  { id: 5, name: "CuboidWhiz", score: 1105000, league: "Master League", rank: 5, avatar: "https://picsum.photos/seed/5/100/100" },
  { id: 6, name: "BlastBuster", score: 980420, league: "Diamond League", rank: 6, avatar: "https://picsum.photos/seed/6/100/100" },
  { id: 7, name: "SquareStar", score: 945000, league: "Diamond League", rank: 7, avatar: "https://picsum.photos/seed/7/100/100" },
  { id: 8, name: "GridGladiator", score: 892100, league: "Gold League", rank: 8, avatar: "https://picsum.photos/seed/8/100/100" },
];
