import { View, Text , StyleSheet , Image , Button} from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';

const IntroScreen = () => {
    const navigation = useNavigation();
    return (
        <View style={styles.container}>
            <Image source={require("../assets/Logo.png")} 
              style={{width:121, height:58}}
            />
             <Image source={require("../assets/sun.png")}
               style={{position:'absolute', bottom:0, right:0 , width:250, height:250}}
             />
             <Button title = "Next Page" onPress={() => navigation.navigate("contactScreen")}/>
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