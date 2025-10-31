export interface DictError {
  title: string;           
  message: string;       
  resolution: string;     
}
export interface License {
  name: string;
  url: string;
}

export interface Phonetic {
  text?: string;         
  audio?: string;       
  sourceUrl?: string;
  license?: License;
}

export interface Definition {
  definition: string;
  example?: string;
  synonyms?: string[];
  antonyms?: string[];
}

export interface Meaning {
  partOfSpeech: string;   
  definitions: Definition[];
  synonyms?: string[];   
  antonyms?: string[];
}

export interface Entry {
  word: string;
  phonetic?: string;        
  phonetics?: Phonetic[];
  meanings: Meaning[];
  sourceUrls?: string[]; 
  license?: License;
  origin?: string;   
}

export type DictSuccess = Entry[];

export type DictApiResponse = DictSuccess | DictError;

export interface HeadingData {
  audioUrl?: string;
  word?: string;
  phonetic?: string;
}

export interface DictError {
  title: string;
  message: string;
  resolution: string;
}

export interface Entry {
  word: string;
  phonetic?: string;
  phonetics?: Phonetic[];
  meanings: {
    partOfSpeech: string;
    definitions: {
      definition: string;
      example?: string;
      synonyms?: string[];
      antonyms?: string[];
    }[];
    synonyms?: string[];
    antonyms?: string[];
  }[];
}

export function isDictError(res: DictApiResponse): res is DictError {
  return !Array.isArray(res) && typeof res.title === "string" && typeof res.message === "string";
}

export type Suggestion = { word: string; score?: number };