import { View, Text , StyleSheet , Image} from 'react-native';
import React from 'react';
import { SplashIcon } from '../assets/sendIcon';
import { vs  , s} from 'react-native-size-matters';


const SplashScreen = () => {
    return (
        <View style={styles.Container}>
            <SplashIcon />
        </View>
    )
}

export default SplashScreen;

const styles = StyleSheet.create({
    Container:{
        alignItems:"center",
        justifyContent:"center",
        marginTop:s(340)
    }
})