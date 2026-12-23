import { View, Text , StyleSheet , Image} from 'react-native';
import React from 'react';
import { vs, s } from "react-native-size-matters";
import LoginInputs from '../components/LoginInputs';
import LoginButton from '../components/LoginButton';
import SignInWith from '../components/signinwith';


const SignInScreen = () => {
    return (
        <View>
           <Text style={styles.title}>Welcome Back!</Text>
           <View style={{marginTop:s(70)}}>
             <LoginInputs />
           </View>

            <View>
               <LoginButton name='Login' />
            </View>

            <View style={{alignItems:"center" , justifyContent:"center"}}>
               <SignInWith />
            </View>
        </View>
    )
}

export default SignInScreen;

const styles = StyleSheet.create({
   title:{
     marginTop:vs(63),
     marginLeft:s(32),
     fontSize:s(36),
     fontWeight:"700",
     color:"#000000",
    width:s(185)
   }
})