import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import React, {FC, useEffect, useRef, useState} from 'react';
import {
  ImageBackground,
  TouchableOpacity,
  Text,
  View,
  Alert,
  StyleSheet,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Timer from '../components/Timer';
import ExerciseTracker from '../components/ExerciseTracker';
import globalStyles from '../config/styles';
import {Colors} from '../config/colors';
import {StackParamList} from '../navigation/types';

// #9: Props capitalised; #23: typed with StackParamList
interface Props {
  navigation: NativeStackNavigationProp<StackParamList, 'WorkoutPage'>;
}

const WorkoutScreen: FC<Props> = ({navigation}) => {
  const [firstMileDone, setFirstMileDone] = useState<boolean>(false);
  const [lastMileDone, setLastMileDone] = useState<boolean>(false);
  const [pullUpsDone, setPullUpsDone] = useState<boolean>(false);
  const [pushupsDone, setPushupsDone] = useState<boolean>(false);
  const [squatsDone, setSquatsDone] = useState<boolean>(false);
  const [resetPage, setReset] = useState<boolean>(false);
  // #6: time is a formatted string ("HH:MM:SS"), not a number
  const [time, setTime] = useState<string>('00:00:00');

  // #4: timeArray moved inside component as a ref — was module-level mutable var
  //     which persisted across navigations and risked data corruption
  // #14: typed as string[] — was wrongly typed as number[] but stores "HH:MM:SS" strings
  const timeArray = useRef<string[]>([]);

  // #5: dateTime captured on mount via ref — was a var re-assigned on every render
  const dateTimeRef = useRef<Date>(new Date());

  useEffect(() => {
    setReset(false);
    dateTimeRef.current = new Date();
    // #4: also reset the time array on mount
    timeArray.current = [];
  }, []);

  const saveData = async () => {
    try {
      await AsyncStorage.setItem(
        dateTimeRef.current.toString(),
        JSON.stringify(timeArray.current),
      );
    } catch (error) {
      // #22: user-facing error instead of silent console.log
      Alert.alert('Error', 'Failed to save workout data.');
    }
  };

  const confirmFinish = () =>
    Alert.alert('Finish Workout', 'Are you ready to log your workout time?', [
      {
        text: 'No',
        onPress: () => setLastMileDone(false),
        style: 'cancel',
      },
      {
        text: 'Yes',
        onPress: () => {
          timeArray.current[2] = time;
          saveData();
          setReset(true);
          navigation.navigate('HomePage');
        },
      },
    ]);

  // Reset handling
  useEffect(() => {
    if (resetPage) {
      setFirstMileDone(false);
      setLastMileDone(false);
    }
  }, [resetPage]);

  // Record split times when milestone states change
  useEffect(() => {
    if (firstMileDone && !(pullUpsDone || pushupsDone || squatsDone)) {
      timeArray.current[0] = time;
    } else if (firstMileDone && pullUpsDone && pushupsDone && squatsDone) {
      timeArray.current[1] = time;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [firstMileDone, lastMileDone, pullUpsDone, pushupsDone, squatsDone]);

  return (
    <ImageBackground
      // #20: inline {padding:10} merged into local style
      style={style.background}
      source={require('../assets/background.jpg')}>
      {/* #20: inline {flex:2} → style.timerWrapper */}
      <View style={style.timerWrapper}>
        <Timer setReset={setReset} setTime={setTime} />
      </View>

      {!firstMileDone ? (
        <TouchableOpacity
          style={style.mileButton}
          onPress={() => setFirstMileDone(true)}>
          <Text style={style.text}>Finish First Mile</Text>
        </TouchableOpacity>
      ) : (
        <View style={style.mileButton}>
          <Text style={style.completedText}>Completed!</Text>
        </View>
      )}

      {/* #20: inline {flex:1} wrappers → style.exerciseWrapper */}
      <View style={style.exerciseWrapper}>
        <ExerciseTracker
          imageURI={require('../assets/pullup.png')}
          increment={5}
          total={100}
          setWorkoutDone={setPullUpsDone}
          workoutDone={pullUpsDone}
          reset={resetPage}
        />
      </View>
      <View style={style.exerciseWrapper}>
        <ExerciseTracker
          imageURI={require('../assets/pushup.png')}
          increment={10}
          total={200}
          setWorkoutDone={setPushupsDone}
          workoutDone={pushupsDone}
          reset={resetPage}
        />
      </View>
      <View style={style.exerciseWrapper}>
        <ExerciseTracker
          imageURI={require('../assets/squat.png')}
          increment={15}
          total={300}
          setWorkoutDone={setSquatsDone}
          workoutDone={squatsDone}
          reset={resetPage}
        />
      </View>

      {!lastMileDone ? (
        <TouchableOpacity style={style.mileButton} onPress={confirmFinish}>
          <Text style={style.text}>Finish Last Mile</Text>
        </TouchableOpacity>
      ) : (
        <Text style={style.completedText}>Completed!</Text>
      )}
    </ImageBackground>
  );
};

const style = StyleSheet.create({
  background: {
    // #20: was [globalStyles.backgroundImage, {padding: 10}]
    flex: 1,
    justifyContent: 'space-between',
    padding: 10,
  },
  timerWrapper: {
    // #20: was inline {flex: 2}
    flex: 2,
  },
  exerciseWrapper: {
    // #20: was inline {flex: 1}
    flex: 1,
  },
  mileButton: {
    flex: 0.5,
    justifyContent: 'center',
    borderRadius: 20,
    borderWidth: 3,
    borderColor: Colors.BLACK,
    backgroundColor: 'silver',
    elevation: 3,
    width: '80%',
    alignSelf: 'center',
  },
  text: {
    textAlign: 'center',
    color: Colors.BLACK,
    fontFamily: 'sans-serif-medium',
    fontSize: 30,
    alignSelf: 'center',
  },
  completedText: {
    flex: 1,
    textAlign: 'center',
    color: Colors.BLACK,
    fontFamily: 'sans-serif-medium',
    fontSize: 42,
    fontWeight: 'bold',
    alignSelf: 'center',
  },
});

export default WorkoutScreen;
