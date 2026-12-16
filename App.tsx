import { StyleSheet } from 'react-native';
import MeditationScreen from './screens/MeditationScreen';

export default function App() {
  return (
      // <IntroScreen />
      // <ContactUsScreen />
      <MeditationScreen />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
