import {StyleSheet, View, Image , Text} from 'react-native';
import React from 'react';
import UserAavtar from '../components/UserAavtar';


const ContactUsScreen = () => {
    return (
        <View style={{marginTop:50, marginLeft:20}}>
           <UserAavtar />
        </View>
    )
}


export default ContactUsScreen;

const styles = StyleSheet.create({
        avatar: {
            height:32,
            width:32,
            borderRadius:16,
        }
})