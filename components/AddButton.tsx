import {StyleSheet, Text, TouchableOpacity} from 'react-native';
import React from 'react';
import { s , vs} from 'react-native-size-matters';
import Entypo from '@expo/vector-icons/Entypo';


const AddButton = () => {
    return (
       <TouchableOpacity style={{
         borderColor:"#F0F5FA",
         borderWidth:s(2),
         backgroundColor:"#fff",
         paddingVertical:s(22),
         borderRadius:s(10),
         justifyContent:"center",
         alignItems:"center",
         marginTop:vs(15),
         flexDirection:"row"
       }}>
          <Entypo name="plus" size={s(16)} color="#FF7622" />
          <Text style={{color:"#FF7622" , fontSize:s(14)}}>Add New</Text>
       </TouchableOpacity>
    )
}


export default AddButton;

const styles = StyleSheet.create({
        
})