export type MuscleMap = Record<string, number>;

export type Exercise = {
    id: number;
    name: string;
    video: any;
    muscles: MuscleMap;
};

export const exercises: Exercise[] = [
    {
        id: 1,
        name: "Flat Bench Press",
        video: require('@/assets/videos/FlatBenchPress.mp4'),
        muscles: { chest: 3, triceps: 2, delts: 1 },
    },
    {
        id: 2,
        name: "Squat",
        video: require('@/assets/videos/Squat.mp4'),
        muscles: { quads: 3, glutes: 2, hamstrings: 1 },
    },
    {
        id: 3,
        name: "Deadlift",
        video: require('@/assets/videos/Deadlift.mp4'),
        muscles: { hamstrings: 3, glutes: 2, lower_back: 1 },
    },
    {
        id: 4,
        name: "Shoulder Press",
        video: require('@/assets/videos/FlatBenchPress.mp4'),
        muscles: { deltoids: 3 },
    },
    {
        id: 5,
        name: "Tricep Pushdown",
        video: require('@/assets/videos/TricepPushdown.mp4'),
        muscles: { triceps: 3 },
    },
];
