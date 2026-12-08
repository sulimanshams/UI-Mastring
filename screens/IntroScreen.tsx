import { View, Text , StyleSheet , Image} from 'react-native';
import React from 'react';

const IntroScreen = () => {
    return (
        <View style={styles.container}>
            <Image source={require("../assets/Logo.png")} 
              style={{width:121, height:58}}
            />
             <Image source={require("../assets/sun.png")}
               style={{position:'absolute', bottom:0, right:0 , width:250, height:250}}
             />
        </View>
    )
}

export default IntroScreen;

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#fff',
        flex:1,
        alignItems: 'center',
        justifyContent: 'center',
    }
})