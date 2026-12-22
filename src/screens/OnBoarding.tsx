import React, {useEffect, useState} from 'react';
import {View, Text, Button, StyleSheet, Image, Dimensions} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';
type Props = {
  onContinue: () => void;
};

type Slide = {
  title: string;
  description: string | null;
  image: any;
};

const slides: Slide[] = [
  {
    title: 'Bienvenue',
    description: 'Cette app vous aide à suivre votre consommation d’eau.',
    image: null,
  },
  {
    title: 'Rappels réguliers',
    description:
      'Recevez des rappels pour boire de l’eau tout au long de la journée. Réglez vous-même la fréquence des rappels.',
    image: null,
  },
  {
    title: 'Débloquer votre téléphone',
    description:
      'Pour chaque rappel, vous devez prendre en photo la gourde ou le verre que vous utilisez pour boire.' +
      " Si la photo contient bien un verre d'eau ou une gourde alors le téléphone sera débloqué et vous pourrez de nouveau l'utiliser.",
    image: null,
  },
  {
    title: 'Suivi quotidien',
    description:
      "Visualisez vos progrès et atteignez vos objectifs hydriques dans l'onglet statistiques.",
    image: null,
  },
];

const {height} = Dimensions.get('window');

const Onboarding: React.FC<Props> = ({onContinue}) => {
  const [currentStep, setCurrentStep] = useState(0);
  const level = useSharedValue(0);

  const progress = currentStep / (slides.length - 1);

  useEffect(() => {
    level.value = withTiming(progress, {duration: 1000});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [progress]);

  const animatedStyle = useAnimatedStyle(() => ({
    height: level.value * height,
  }));

  const handleNext = () => {
    if (currentStep < slides.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      onContinue();
    }
  };

  const slide = slides[currentStep];
  return (
    <View style={styles.container}>
      {/* Niveau d'eau en arrière-plan */}
      <View style={styles.waterContainer}>
        <Animated.View style={[styles.waterLevel, animatedStyle]} />
      </View>

      {/* Contenu au-dessus du niveau d'eau */}
      <View style={styles.contentContainer}>
        {slide.image && (
          <Image
            source={slide.image}
            style={styles.image}
            resizeMode="contain"
          />
        )}

        {slide.title && <Text style={styles.title}>{slide.title}</Text>}
        {slide.description && (
          <Text style={styles.text}>{slide.description}</Text>
        )}

        <Button
          title={currentStep === slides.length - 1 ? 'Commencer' : 'Continuer'}
          onPress={handleNext}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wave: {
    width: 100,
    aspectRatio: 1,
    overflow: 'hidden',
    backgroundColor: 'white',
  },
  waveBall: {
    width: 100,
    aspectRatio: 1,
    borderRadius: 50,
    overflow: 'hidden',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  waterContainer: {
    position: 'absolute', // Permet de positionner la barre d'eau en arrière-plan
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#e0e0e0', // Fond de la "barre de niveau d'eau"
    borderRadius: 10,
    overflow: 'hidden',
  },
  waterLevel: {
    width: '100%',
    position: 'absolute',
    bottom: 0,
    backgroundColor: '#2893eb',
    left: 0,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
  },
  waterWaves: {
    position: 'absolute',
    width: '200%', // La vague est plus large que l'écran pour permettre une animation fluide
    height: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.3)', // Couleur de la vague (légèrement transparente)
    borderRadius: 20,
    zIndex: 1,
  },
  contentContainer: {
    position: 'absolute', // Positionnement au-dessus de la barre d'eau
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1, // S'assure que le contenu est par-dessus la barre d'eau
  },
  image: {
    width: '80%',
    height: 200,
    marginBottom: 30,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  text: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 30,
  },
});

export default Onboarding;
