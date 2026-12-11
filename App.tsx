import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import IntroScreen from './screens/IntroScreen';
import ContactUsScreen from './screens/ContactUsScreen';

export default function App() {
  return (
      // <IntroScreen />
      <ContactUsScreen />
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
