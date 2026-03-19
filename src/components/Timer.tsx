import React, {FC, SetStateAction, useEffect, useRef, useState} from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {Colors} from '../config/colors';

// #9: Props capitalised
// #6: setTime accepts string — was Dispatch<SetStateAction<number>> forcing a
//     dangerous "as unknown as number" cast at the call site
interface Props {
  setReset: React.Dispatch<SetStateAction<boolean>>;
  setTime: React.Dispatch<SetStateAction<string>>;
}

const pad = (n: number) => (n < 10 ? '0' : '') + n;

const formatTime = (ms: number): string => {
  const totalSeconds = Math.floor(ms / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
};

const Timer: FC<Props> = props => {
  const [stopWatchRunning, setStopWatchRunning] = useState(false);
  const [elapsedMs, setElapsedMs] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTimeRef = useRef<number>(0);
  const accumulatedRef = useRef<number>(0);

  useEffect(() => {
    if (stopWatchRunning) {
      startTimeRef.current = Date.now();
      intervalRef.current = setInterval(() => {
        const ms = accumulatedRef.current + (Date.now() - startTimeRef.current);
        setElapsedMs(ms);
        // #6: formatTime returns a string — no cast needed now that setTime is Dispatch<string>
        props.setTime(formatTime(ms));
      }, 100);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      accumulatedRef.current = elapsedMs;
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [stopWatchRunning]);

  const toggleStart = () => {
    setStopWatchRunning(prev => !prev);
    props.setReset(false);
  };

  const resetStopWatch = () => {
    setStopWatchRunning(false);
    accumulatedRef.current = 0;
    setElapsedMs(0);
    props.setReset(true);
  };

  return (
    <View style={style.container}>
      <View style={style.timer}>
        {/* #20: was options.text (a plain JS object, not StyleSheet) — moved into style sheet */}
        <Text style={style.timerText}>{formatTime(elapsedMs)}</Text>
      </View>
      {/* #20: inline {flexDirection:'row', flex:1} → style.buttonRow */}
      <View style={style.buttonRow}>
        <TouchableOpacity style={style.startResetButtons} onPress={toggleStart}>
          <Text style={style.text}>{!stopWatchRunning ? 'Start' : 'Stop'}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={style.startResetButtons}
          onPress={resetStopWatch}>
          <Text style={style.text}>Reset</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Timer;

const style = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    shadowOffset: {width: 6, height: 6},
    shadowOpacity: 0.8,
    shadowRadius: 50,
    padding: 5,
    justifyContent: 'space-between',
  },
  timer: {
    flex: 1.5,
    alignSelf: 'center',
    justifyContent: 'center',
  },
  // #20: was a plain JS object (options.text) — now in StyleSheet.create
  timerText: {
    fontSize: 70,
    color: Colors.WHITE,
    marginLeft: 7,
  },
  buttonRow: {
    // #20: was inline {flexDirection: 'row', flex: 1}
    flexDirection: 'row',
    flex: 1,
  },
  startResetButtons: {
    flex: 1,
    flexDirection: 'row',
    borderRadius: 20,
    borderWidth: 3,
    borderColor: Colors.BLACK,
    backgroundColor: 'mediumseagreen',
    elevation: 3,
    margin: 15,
  },
  text: {
    flex: 1,
    textAlign: 'center',
    color: Colors.BLACK,
    fontFamily: 'sans-serif-medium',
    fontSize: 30,
    fontWeight: 'bold',
    alignSelf: 'center',
  },
});
