import {timeDiff} from '../components/util/timeDiff';

describe('timeDiff', () => {
  it('returns 00:00:00 when inputs are equal', () => {
    expect(timeDiff('01:00:00', '01:00:00')).toBe('00:00:00');
  });

  it('calculates a simple minute difference', () => {
    expect(timeDiff('00:30:00', '00:15:00')).toBe('00:15:00');
  });

  it('calculates across hour boundaries', () => {
    expect(timeDiff('02:00:00', '01:00:00')).toBe('01:00:00');
  });

  it('calculates hours + minutes + seconds correctly', () => {
    expect(timeDiff('01:30:45', '00:15:10')).toBe('01:15:35');
  });

  it('returns 00:00:00 when totalTime is undefined', () => {
    expect(timeDiff(undefined, '00:30:00')).toBe('00:00:00');
  });

  it('returns 00:00:00 when runStartTime is undefined', () => {
    expect(timeDiff('01:00:00', undefined)).toBe('00:00:00');
  });

  it('returns 00:00:00 when both inputs are undefined', () => {
    expect(timeDiff(undefined, undefined)).toBe('00:00:00');
  });

  it('pads single-digit values with a leading zero', () => {
    expect(timeDiff('00:05:09', '00:01:03')).toBe('00:04:06');
  });
});
