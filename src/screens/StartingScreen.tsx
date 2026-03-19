import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import React, {FC} from 'react';
import {
  ImageBackground,
  TouchableOpacity,
  Text,
  View,
  StyleSheet,
} from 'react-native';
import globalStyles from '../config/styles';
import {StackParamList} from '../navigation/types';

// #9: Props capitalised
// #19: removed unused imports: useState, useRef, useEffect, Animated
// #23: typed with StackParamList instead of generic NavigationProp<ParamListBase>
interface Props {
  navigation: NativeStackNavigationProp<StackParamList, 'HomePage'>;
}

const StartingScreen: FC<Props> = ({navigation}) => {
  return (
    <ImageBackground
      style={globalStyles.backgroundImage}
      source={require('../assets/geometricBackground.jpg')}>
      {/* #20: inline {flex:1} → style.titleWrapper */}
      <View style={style.titleWrapper}>
        <Text style={globalStyles.titleStyle}>Murph Workout</Text>
      </View>
      <View style={globalStyles.startingScreenButtonView}>
        <TouchableOpacity
          style={globalStyles.buttonStyle}
          onPress={() => navigation.navigate('WorkoutPage')}>
          <Text style={globalStyles.textStyle}>Start</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={globalStyles.buttonStyle}
          onPress={() => navigation.navigate('HistoryPage')}>
          <Text style={globalStyles.textStyle}>History</Text>
        </TouchableOpacity>
      </View>
      {/* #20: inline {flex:1} spacer → style.spacer */}
      <View style={style.spacer} />
    </ImageBackground>
  );
};

export default StartingScreen;

const style = StyleSheet.create({
  titleWrapper: {
    flex: 1,
  },
  spacer: {
    flex: 1,
  },
});
