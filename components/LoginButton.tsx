import {StyleSheet, View, Image , Text, TouchableOpacity, Button} from 'react-native';
import React from 'react';
import UserAavtar from '../components/UserAavtar';
import BackButton from '../components/BackButton';
import { vs  , s} from 'react-native-size-matters';
import { SendIcon } from '../assets/sendIcon';


interface ButtonProps{
    name:string
}


const LoginButton : React.FC<ButtonProps> = ({name}) => {
    return (
        <View style={{justifyContent:"center" , alignItems:"center"}}>
            <TouchableOpacity
             style={styles.button}
            >
                <Text style={styles.textStyle}>{name}</Text>
            </TouchableOpacity>
        </View>
    )
}


export default LoginButton;

const styles = StyleSheet.create({
        button:{
            backgroundColor:"#F83758",
            width:s(317),
            height:s(55),
            alignItems:"center",
            justifyContent:"center",
            marginTop:s(55),
            borderRadius:s(5)
        },
        textStyle:{
                color:"#FFFFFF",
                fontSize:s(20),
                fontWeight:"600"
        }
        
})