import { StyleSheet } from 'react-native';
import MeditationScreen from './screens/MeditationScreen';
import PaymentScreen from './screens/PaymentScreen';

export default function App() {
  return (
      // <IntroScreen />
      // <ContactUsScreen />
      // <MeditationScreen />
      <PaymentScreen />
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
