import {StyleSheet, View, Image , Text, TouchableOpacity} from 'react-native';
import React from 'react';
import UserAavtar from '../components/UserAavtar';
import BackButton from '../components/BackButton';
import { vs  , s} from 'react-native-size-matters';
import { SendIcon } from '../assets/sendIcon';


const SendButton = () => {
    return (
        <TouchableOpacity style={styles.circle}>
          <SendIcon />
        </TouchableOpacity>
    )
}


export default SendButton;

const styles = StyleSheet.create({
        circle: {
            height: s(46),
            width: s(46),
            borderRadius: s(23),
            justifyContent:"center",
            alignItems:"center",
            backgroundColor:"#1077AF",
        }
        
})