import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

type ScheduleState = {
  completedPassages: Record<string, boolean>;
  toggleCompletion: (passageId: string) => void;
};

export const useScheduleStore = create<ScheduleState>()(
  persist(
    (set) => ({
      completedPassages: {},
      toggleCompletion: (passageId) =>
        set((state) => {
          const newCompleted = { ...state.completedPassages };
          if (newCompleted[passageId]) {
            delete newCompleted[passageId];
          } else {
            newCompleted[passageId] = true;
          }
          return { completedPassages: newCompleted };
        }),
    }),
    {
      name: 'reading-schedule-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
