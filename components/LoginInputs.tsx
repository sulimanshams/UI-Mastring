import {StyleSheet, View, Image , Text, TouchableOpacity, TextInput} from 'react-native';
import React, { useState } from 'react';
import UserAavtar from '../components/UserAavtar';
import BackButton from '../components/BackButton';
import { vs  , s} from 'react-native-size-matters';
import { SendIcon } from '../assets/sendIcon';
import { FontAwesome } from '@expo/vector-icons';


const LoginInputs = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

    return (
        <View style={styles.container}>
            <View style={styles.inputs}>
                <FontAwesome name='user' size={20} color="#626262" style={styles.leftIcon} />
                <TextInput 
                style={styles.input}
                  placeholder='Username or Email'
                  placeholderTextColor="#676767"
                  value={username}
                  autoCapitalize="none"
                  keyboardType="email-address"
                />
            </View>
        </View>
    )
}


export default LoginInputs;

const styles = StyleSheet.create({
       
        container:{
            width:"100%",
            paddingHorizontal:s(20)
        } ,

        inputs:{
            flexDirection:"row",
            alignItems:"center",
            backgroundColor:"#F3F3F3",
            borderWidth:s(1),
            borderColor:"#A8A8A9",
            borderRadius:s(10),
            height:vs(55),
            paddingHorizontal:s(15),
            marginBottom:s(20)
        } ,

        leftIcon:{
            marginRight:s(12),
            width:s(20),
            textAlign:"center"
        } ,
        input:{
            flex:1,
            fontSize:s(14),
            color:"#000000"
        }
})