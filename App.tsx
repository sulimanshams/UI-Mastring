import { StyleSheet } from 'react-native';
import MeditationScreen from './screens/MeditationScreen';
import PaymentScreen from './screens/PaymentScreen';
import SplashScreen from './screens/SplashScreen';
import SignInScreen from './screens/SignInScreen';
import GetStartedScreen from './screens/GetStartedScreen';
import MainStack from './navigation/MainStackNavigator';
import { NavigationContainer } from '@react-navigation/native';
import MyTabs from './navigation/ButtonTabs';

export default function App() {
  return (
    <NavigationContainer>
     <MyTabs />
    </NavigationContainer>
      // <IntroScreen />
      // <ContactUsScreen />
      // <MeditationScreen />
      // <PaymentScreen />
      // <SplashScreen />
      // <SignInScreen />
      // <GetStartedScreen />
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
