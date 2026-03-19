// #16: renamed from .tsx — no JSX in this file

const pad = (n: number): string => (n < 10 ? '0' : '') + n;

// Accepts undefined to handle incomplete workout data (e.g. timeArray[1] may not exist)
const timeDiff = (
  totalTime: string | undefined,
  runStartTime: string | undefined,
): string => {
  if (!totalTime || !runStartTime) {
    return '00:00:00';
  }

  // #8: var → const throughout
  const totalTimeSplit = totalTime.split(':');
  const runStartTimeSplit = runStartTime.split(':');

  const totalTimeInSec =
    Number(totalTimeSplit[0]) * 3600 +
    Number(totalTimeSplit[1]) * 60 +
    Number(totalTimeSplit[2]);

  const runStartTimeInSec =
    Number(runStartTimeSplit[0]) * 3600 +
    Number(runStartTimeSplit[1]) * 60 +
    Number(runStartTimeSplit[2]);

  const diffInSec = totalTimeInSec - runStartTimeInSec;

  // #1: fixed hours — was (diffInSec % 3600) / 3600 which always equals 0
  const hours = pad(Math.floor(diffInSec / 3600));
  const mins = pad(Math.floor((diffInSec % 3600) / 60));
  const seconds = pad(diffInSec % 60);

  return `${hours}:${mins}:${seconds}`;
};

export {timeDiff};
