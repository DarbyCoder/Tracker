import { workouts } from '@/app/data/workouts';
import { create } from 'zustand';

type Workout = Record<string, number[]>;

interface WorkoutState {
    workouts: Workout;
    setWorkouts: (workouts: Workout) => void;
    addWorkout: (name: string, exerciseIds: number[]) => void;
}

export const useWorkoutStore = create<WorkoutState>((set) => ({
    workouts: workouts[0] ?? {},
    setWorkouts: (workouts) => set({ workouts }),
    addWorkout: (name, exerciseIds) => set((state) => ({
        workouts: {
            ...state.workouts,
            [name]: exerciseIds,
        },
    })),
}));
