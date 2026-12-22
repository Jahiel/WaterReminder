/* eslint-env jest */

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

jest.mock('react-native-reanimated', () =>
  require('react-native-reanimated/mock'),
);

jest.mock('react-native-sensors', () => {
  const {of} = require('rxjs');
  return {
    accelerometer: of({x: 0, y: 0, z: 0, timestamp: 0}),
    SensorTypes: {accelerometer: 'accelerometer'},
    setUpdateIntervalForType: jest.fn(),
  };
});
