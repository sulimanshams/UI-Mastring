import {StyleSheet, View, Image , Text} from 'react-native';
import React from 'react';
import { s } from 'react-native-size-matters';


const UserAavtar = () => {
    return (
        <Image
            source={require("../assets/Avatar.jpg")}
          style={styles.avatar}
        
        />
    )
}


export default UserAavtar;

const styles = StyleSheet.create({
        avatar: {
            height:s(36),
            width:s(36),
            borderRadius:s(18),
        }
})