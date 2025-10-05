import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { Keyword } from '@/types';

type JournalState = {
  words: Keyword[];
  addWord: (word: Keyword) => void;
  removeWord: (word: string) => void;
};

export const useJournalStore = create<JournalState>()(
  persist(
    (set) => ({
      words: [],
      addWord: (keyword) =>
        set((state) => {
          if (state.words.find((k) => k.word === keyword.word)) {
            return state; // Word already exists
          }
          return { words: [...state.words, keyword] };
        }),
      removeWord: (word) =>
        set((state) => ({
          words: state.words.filter((k) => k.word !== word),
        })),
    }),
    {
      name: 'explorers-journal-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
