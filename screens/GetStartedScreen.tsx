import { View, Text , StyleSheet , Image} from 'react-native';
import React from 'react';

const GetStartedScreen = () => {
    return (
        <View style={styles.container}>
            <Image source={require("../assets/Start.png")} 
              style={{width:121, height:58}}
            />
        
        </View>
    )
}

export default GetStartedScreen;

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#fff',
        flex:1,
        alignItems: 'center',
        justifyContent: 'center',
    }
})