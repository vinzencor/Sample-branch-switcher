import { reactive } from 'vue';

interface BreakSettings {
    breakDuration: number; // in minutes
    breakInterval: number; // in minutes
}

interface BreakState {
    isBreakTime: boolean;
    remainingTime: number; // in seconds
    settings: BreakSettings;
}

const breakStore = reactive<BreakState>({
    isBreakTime: false,
    remainingTime: 0,
    settings: {
        breakDuration: 5, // default break duration
        breakInterval: 25, // default break interval
    },
});

const startBreakTimer = () => {
    breakStore.isBreakTime = true;
    breakStore.remainingTime = breakStore.settings.breakDuration * 60; // convert to seconds
};

const endBreakTimer = () => {
    breakStore.isBreakTime = false;
    breakStore.remainingTime = 0;
};

const snoozeBreak = (additionalMinutes: number) => {
    breakStore.remainingTime += additionalMinutes * 60; // add snooze time in seconds
};

const extendBreak = (additionalMinutes: number) => {
    breakStore.remainingTime += additionalMinutes * 60; // extend break time in seconds
};

export { breakStore, startBreakTimer, endBreakTimer, snoozeBreak, extendBreak };