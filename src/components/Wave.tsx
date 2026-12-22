import React, {useEffect} from 'react';
import {View, Dimensions, StyleSheet} from 'react-native';
import Svg, {Path} from 'react-native-svg';
import Animated, {
  useSharedValue,
  useDerivedValue,
  useAnimatedProps,
  withSpring,
} from 'react-native-reanimated';
import {
  accelerometer,
  SensorTypes,
  setUpdateIntervalForType,
} from 'react-native-sensors';
import {map, filter} from 'rxjs/operators';

const SIZE = Dimensions.get('window').width;
const AnimatedPath = Animated.createAnimatedComponent(Path);

const adjustAxis = (value: number): number => 0.5 + -value / 1.5;

const Wave = () => {
  const linePoint = useSharedValue(0);
  const controlPoint = useSharedValue(0);

  useEffect(() => {
    // Set update interval (in ms)
    setUpdateIntervalForType(SensorTypes.accelerometer, 100);

    const subscription = accelerometer
      .pipe(
        filter(({x}) => x != null),
        map(({x}) => adjustAxis(x)),
      )
      .subscribe(adjustedX => {
        linePoint.value = withSpring(adjustedX, {
          damping: 1000,
          mass: 1,
          stiffness: 10,
        });

        controlPoint.value = withSpring(adjustedX / 2 + 0.25, {
          damping: 15,
          stiffness: 80,
          mass: 1,
        });
      });

    return () => subscription.unsubscribe();
  });

  const data = useDerivedValue(() => {
    return {
      start: {x: 0, y: linePoint.value},
      c1: {x: 0.4, y: controlPoint.value},
      c2: {x: 0.6, y: 1 - controlPoint.value},
      end: {x: 1, y: 1 - linePoint.value},
    };
  });

  const animatedProps = useAnimatedProps(() => {
    const {start, c1, c2, end} = data.value;
    return {
      d: `M ${start.x} ${start.y} C ${c1.x} ${c1.y} ${c2.x} ${c2.y} ${end.x} ${end.y} L 1 1 L 0 1 Z`,
    };
  });

  return (
    <View style={styles.container}>
      <Svg width={SIZE} height={SIZE} style={styles.svg} viewBox="0 0 1 1">
        <AnimatedPath fill="#0099ff" animatedProps={animatedProps} />
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#273036',
  },
  svg: {
    backgroundColor: '#273036',
    zIndex: 1,
  },
});

export default Wave;
