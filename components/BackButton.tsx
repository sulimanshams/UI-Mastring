import {StyleSheet, View, Image , Text, TouchableOpacity} from 'react-native';
import React from 'react';
import { s } from 'react-native-size-matters';
import Entypo from '@expo/vector-icons/Entypo';


const BackButton = () => {
    return (
       <TouchableOpacity style={styles.container}>
            <Entypo name="chevron-thin-left" size={s(20)} color="black" />
       </TouchableOpacity>
    )
}


export default BackButton;

const styles = StyleSheet.create({
        container: {
            width:s(36),
            height:s(36),
            borderRadius:s(18),
            backgroundColor:'#ecf0f1ce',
            justifyContent:'center',
            alignItems:'center',
        }
})