import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import IntroScreen from '../screens/IntroScreen';
import ContactUsScreen from '../screens/ContactUsScreen';
import MeditationScreen from '../screens/MeditationScreen';
import { vs, s } from "react-native-size-matters";
import { Ionicons } from '@expo/vector-icons';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';


const Tab = createBottomTabNavigator();

export default function MyTabs() {
    return (
        <Tab.Navigator 
          screenOptions={{
            tabBarActiveTintColor:"green",
            tabBarInactiveTintColor:"#A7CCF6",
            tabBarStyle: {
                    backgroundColor:"purple"
            },
            tabBarLabelStyle:{
                fontSize:s(15),
                fontWeight:"bold"
            },
            // tabBarIcon:({color , focused , size}) => {
            //     return <Ionicons name="home"  color={color} size={size}/>
            // }
          }}
        >
            <Tab.Screen options={{title: "Intro" , tabBarIcon: ({color}) => <FontAwesome name="home" size={24} color={color} />}} name="IntroScreen" component={IntroScreen}/>
            <Tab.Screen options={{title:"Contact" , tabBarIcon:({color}) => <FontAwesome6 name="contact-book" size={24} color={color} />}} name="contactUsScreen" component={ContactUsScreen}/>
            <Tab.Screen options={{title:"Meditation" , tabBarIcon:({color}) => <MaterialCommunityIcons name="meditation" size={24} color={color} /> }} name="MedicianScreen" component={MeditationScreen}/>

        </Tab.Navigator>
    )
}