import { View, Text , StyleSheet , Image} from 'react-native';
import React from 'react';
import { vs, s } from "react-native-size-matters";
import LoginButton from '../components/LoginButton';


const GetStartedScreen = () => {
    return (
        <View style={styles.container}>
            <Image source={require("../assets/Start.jpg")} 
            style={styles.backgroundImage}
            />


            <View style={styles.content}>
            <View style={{width:s(315) , height:s(123) , alignItems:"center" , justifyContent:"center" , flexWrap:"wrap"}}>
               <Text style={styles.title}>You want Authentic, here you go!</Text>
            </View>
             <View>
               <Text style={{color:"#fff" , fontSize:s(14)}}>Find it here, buy it now!</Text>
            </View>

             <View>
               <LoginButton name='Get Started' />
            </View>
            </View>
        </View>
    )
}

export default GetStartedScreen;

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#fff',
        flex:1,
    },
    backgroundImage:{
        width:"100%",
        height:"100%",
        position:"absolute"
    },
    content:{
        flex:1,
        justifyContent:"flex-end",
        alignItems:"center",
        paddingHorizontal:s(20),
        paddingBottom:s(50),
    },
    title:{
        fontSize:s(34),
        color:"#FFFFFF",
        fontWeight:"600",
        
    }
})