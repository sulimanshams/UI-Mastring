import {StyleSheet, View, Image , Text, TouchableOpacity} from 'react-native';
import React from 'react';
import UserAavtar from '../components/UserAavtar';
import BackButton from '../components/BackButton';
import { vs  , s} from 'react-native-size-matters';
import { BankCardIcon, SendIcon } from '../assets/sendIcon';


const CardBox = () => {
    return (
      <View style={styles.CardContainer}>
          <BankCardIcon />
          <Text style={{fontSize:s(16) , fontWeight:"bold" , color:"#32343E" , marginTop:vs(17)}}>No master card added</Text>
          <Text style={{fontSize:s(15) , marginTop:vs(6) , color:"#2D2D2D" , textAlign:"center"}}>You can add a mastercard and save it for later</Text>
      </View>
    )
}


export default CardBox;

const styles = StyleSheet.create({
     CardContainer:{
        backgroundColor: "#F7F8F9",
        // height:vs(257),
        borderRadius:s(10),
        marginTop:vs(25),
        justifyContent:"center",
        alignItems:"center",
        paddingVertical:vs(35),
        paddingHorizontal:s(30)
     }   
        
})