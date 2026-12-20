export type GroupCode = 'G1' | 'G2' | 'G3' | 'G4' | 'G5' | 'G6' | 'G7' | 'G8';

/** 0 = حاضر، 2 = غائب */
export type WeekCode = 0 | 2;

export type WeekTuple = [
  WeekCode,
  WeekCode,
  WeekCode,
  WeekCode,
  WeekCode,
  WeekCode,
  WeekCode,
  WeekCode,
  WeekCode,
];

export type StudentRaw = readonly [name: string, group: GroupCode, weeks: WeekTuple];

export type ScoreValue = 0 | 2 | 3 | 4 | 5;

export interface StudentRecord {
  id: string;
  name: string;
  normalizedName: string;
  score: ScoreValue;
}
