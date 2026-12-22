import { StyleSheet } from 'react-native';
import MeditationScreen from './screens/MeditationScreen';
import PaymentScreen from './screens/PaymentScreen';
import SplashScreen from './screens/SplashScreen';
import SignInScreen from './screens/SignInScreen';
import GetStartedScreen from './screens/GetStartedScreen';

export default function App() {
  return (
      // <IntroScreen />
      // <ContactUsScreen />
      // <MeditationScreen />
      // <PaymentScreen />
      // <SplashScreen />
      // <SignInScreen />
      <GetStartedScreen />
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
