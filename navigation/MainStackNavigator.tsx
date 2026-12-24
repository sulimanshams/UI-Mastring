import { createStackNavigator } from "@react-navigation/stack";
import IntroScreen from "../screens/IntroScreen";
import ContactUsScreen from "../screens/ContactUsScreen";
import MeditationScreen from "../screens/MeditationScreen";



const Stack = createStackNavigator();


function MainStack() {
    return(
        <Stack.Navigator>
            <Stack.Screen name="IntroScreen"component={IntroScreen} />
            <Stack.Screen name="contactScreen"component={ContactUsScreen} />
            <Stack.Screen name="MeditationScreen"component={MeditationScreen} />

        </Stack.Navigator>
    )
}


export default MainStack