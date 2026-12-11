import {StyleSheet, View, Image , Text} from 'react-native';
import React from 'react';
import UserAavtar from '../components/UserAavtar';
import BackButton from '../components/BackButton';
import { vs } from 'react-native-size-matters';


const ContactUsScreen = () => {
    return (
        <View style={{marginTop:50, padding:vs(20)}}>
            <View style={styles.header}>
             <BackButton />
             <UserAavtar />
            </View>
        </View>
    )
}


export default ContactUsScreen;

const styles = StyleSheet.create({
        avatar: {
            height:32,
            width:32,
            borderRadius:16,
        } ,

        header:{
            flexDirection:"row",
            justifyContent:"space-between"
        }
        
})