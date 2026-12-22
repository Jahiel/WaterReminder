import React, {useEffect, useState} from 'react';
import {ActivityIndicator, StyleSheet, View} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
// import OnboardingScreen from './src/screens/OnBoarding';
import HomeScreen from './src/screens/Home';
import Wave from './src/components/Wave';

const App = () => {
  const [firstLaunch, setFirstLaunch] = useState<boolean | null>(null);

  useEffect(() => {
    console.log('oui');
    if (__DEV__) {
      setFirstLaunch(true);
      // En mode debug, on affiche toujours l'onboarding
      return;
    }

    const checkFirstLaunch = async () => {
      try {
        const hasLaunched = await AsyncStorage.getItem('hasLaunched');
        if (hasLaunched === null) {
          await AsyncStorage.setItem('hasLaunched', 'true');
          setFirstLaunch(true);
        } else {
          setFirstLaunch(false);
        }
      } catch (error) {
        console.error('Erreur stockage local :', error);
        setFirstLaunch(false);
      }
    };

    checkFirstLaunch();
  }, []);

  if (firstLaunch === null) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (firstLaunch) {
    // return <OnboardingScreen onContinue={() => setFirstLaunch(false)} />;
    return <Wave />;
  }

  return <HomeScreen />;
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
});

<View style={styles.container} />;
