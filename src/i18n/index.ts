import { en } from './en';
import { ru } from './ru';
import { uz } from './uz';

export const dictionariesMap = {
  en,
  ru,
  uz
};

export type Languages = keyof typeof dictionariesMap;
export type Dictionary = typeof en;
export type Dictionaries = Record<Languages, Dictionary>;
