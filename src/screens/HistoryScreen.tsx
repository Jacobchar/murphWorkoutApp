import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import React, {FC, useEffect, useState} from 'react';
import {
  ImageBackground,
  TouchableOpacity,
  Text,
  View,
  StyleSheet,
  Image,
  FlatList,
  Alert,
  ActivityIndicator,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import globalStyles from '../config/styles';
import {Colors} from '../config/colors';
import {timeDiff} from '../components/util/timeDiff';
import {StackParamList} from '../navigation/types';

// #9: Props capitalised; #23: typed with StackParamList
interface Props {
  navigation: NativeStackNavigationProp<StackParamList, 'HistoryPage'>;
}

// #11: Replace any[] with proper types matching AsyncStorage.multiGet return shape
type WorkoutEntry = readonly [string, string | null];

const HistoryScreen: FC<Props> = () => {
  const [historyDataList, setHistoryDataList] = useState<WorkoutEntry[]>([]);
  const [itemDeleted, setItemDeleted] = useState<boolean>(false);
  const [dataReady, setDataReady] = useState<boolean>(false);

  // #11: parameter typed as WorkoutEntry
  const confirmDelete = (item: WorkoutEntry) =>
    Alert.alert(
      'Delete Log Entry',
      'Are you sure you want to delete this entry?',
      [
        {text: 'No', style: 'cancel'},
        {
          text: 'Yes',
          onPress: () => deleteLogEntry(item),
        },
      ],
    );

  const importData = async () => {
    try {
      const keys = await AsyncStorage.getAllKeys();
      const result = await AsyncStorage.multiGet(keys);
      // #3: fixed sort formula — was getFullYear() * 2 which breaks cross-year comparisons
      const sorted = [...result].sort(
        (a, b) => new Date(b[0]).getTime() - new Date(a[0]).getTime(),
      );
      setHistoryDataList(sorted);
      setDataReady(true);
    } catch (error) {
      // #22: user-facing error instead of silent console.error
      setDataReady(true);
      Alert.alert('Error', 'Failed to load workout history.');
    }
  };

  const deleteLogEntry = async (item: WorkoutEntry) => {
    try {
      await AsyncStorage.removeItem(item[0]);
      setItemDeleted(true);
    } catch (error) {
      // #22: user-facing error
      Alert.alert('Error', 'Failed to delete entry.');
    }
  };

  useEffect(() => {
    importData();
  }, []);

  useEffect(() => {
    if (itemDeleted) {
      setItemDeleted(false);
      importData();
    }
  }, [itemDeleted]);

  const renderScreen = () => {
    if (!dataReady) {
      return (
        <View style={style.container}>
          <ActivityIndicator size="large" />
        </View>
      );
    }

    if (historyDataList.length !== 0) {
      // #12: != → !==
      const numEntries = historyDataList.length;
      return (
        <View style={style.container}>
          {/* #20: inline {flexDirection:'row'} moved to style.headerRow */}
          <View style={style.headerRow}>
            <Text style={[style.text, style.smallText]}> First Mile </Text>
            <Text style={style.text}> Total </Text>
            <Text style={[style.text, style.smallText]}> Last Mile </Text>
          </View>
          <FlatList
            data={historyDataList}
            // #24: keyExtractor added — was using default index key
            keyExtractor={item => item[0]}
            renderItem={({item, index}) => renderItem(item, index, numEntries)}
          />
        </View>
      );
    }

    // #2: fixed missing return — was JSX without return, rendered nothing
    return (
      <View style={style.container}>
        <Text style={style.emptyText}>No Logs Available</Text>
      </View>
    );
  };

  // #11: item typed as WorkoutEntry
  const renderItem = (
    item: WorkoutEntry,
    index: number,
    totalEntries: number,
  ) => {
    const times: (string | undefined)[] = item[1] ? JSON.parse(item[1]) : [];
    // #8: var → const
    const invertedIndex = totalEntries - index;
    return (
      // #20: inline {flex:1, flexDirection:'row', padding:10} → style.itemRow
      <View style={style.itemRow}>
        <Text style={style.text}> {invertedIndex}. </Text>
        <Text style={style.mileText}>{times[0]}</Text>
        <Text style={style.timeText}>{times[2]}</Text>
        <Text style={style.mileText}>{timeDiff(times[2], times[1])}</Text>
        <TouchableOpacity
          style={style.deleteButton}
          onPress={() => confirmDelete(item)}>
          <Image
            style={style.deleteImage}
            source={require('../assets/garbageCan.png')}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <ImageBackground
      // #20: inline {flexDirection:'column'} removed (column is default and was redundant)
      style={globalStyles.backgroundImage}
      source={require('../assets/background.jpg')}>
      {/* #20: inline {flex:1} → style.titleWrapper */}
      <View style={style.titleWrapper}>
        <Text style={style.titleStyle}>Workout History</Text>
      </View>
      {renderScreen()}
    </ImageBackground>
  );
};

export default HistoryScreen;

const style = StyleSheet.create({
  container: {
    flex: 7,
    flexDirection: 'column',
  },
  titleWrapper: {
    flex: 1,
  },
  headerRow: {
    // #20: was inline {flexDirection: 'row'}
    flexDirection: 'row',
  },
  itemRow: {
    // #20: was inline {flex: 1, flexDirection: 'row', padding: 10}
    flex: 1,
    flexDirection: 'row',
    padding: 10,
  },
  deleteButton: {
    flex: 1,
    flexDirection: 'row',
    borderRadius: 20,
    borderWidth: 3,
    borderColor: Colors.BLACK,
    backgroundColor: Colors.GREY,
    elevation: 3,
    width: '100%',
    height: '100%',
  },
  text: {
    flex: 1,
    textAlign: 'center',
    color: Colors.WHITE,
    fontFamily: 'sans-serif-medium',
    fontSize: 25,
    alignSelf: 'center',
  },
  smallText: {
    // #20: was inline {alignSelf: 'flex-end'} spread onto style.text
    alignSelf: 'flex-end',
  },
  emptyText: {
    // #20: was inline {textAlign: 'center'} spread onto style.text
    textAlign: 'center',
    color: Colors.WHITE,
    fontFamily: 'sans-serif-medium',
    fontSize: 25,
  },
  mileText: {
    flex: 2,
    textAlign: 'center',
    color: Colors.BLACK,
    fontFamily: 'sans-serif-medium',
    fontSize: 15,
    alignSelf: 'center',
  },
  timeText: {
    flex: 4,
    textAlign: 'center',
    color: Colors.WHITE,
    fontFamily: 'sans-serif-medium',
    fontWeight: 'bold',
    fontSize: 30,
    alignSelf: 'center',
  },
  deleteImage: {
    flex: 1,
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
    alignSelf: 'center',
    backgroundColor: 'transparent',
  },
  titleStyle: {
    textAlign: 'center',
    color: Colors.BACKGROUND,
    paddingTop: 20,
    fontFamily: 'sans-serif-medium',
    fontSize: 50,
    fontWeight: 'bold',
    textShadowColor: 'grey',
    textShadowRadius: 50,
  },
});
