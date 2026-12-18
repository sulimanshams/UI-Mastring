import { View, Text , StyleSheet , Image} from 'react-native';
import React from 'react';
import BackButton from '../components/BackButton';
import { vs, s } from "react-native-size-matters";
import { CashIcon } from '../assets/sendIcon';


const PaymentCard = () => {
    return (
        <View style={{width:s(85)}}>
            <View style={styles.card}>
              <CashIcon />
            </View>
           <Text style={styles.lable}>Cash</Text>
        </View>
    )
}

export default PaymentCard;

const styles = StyleSheet.create({
   card:{
     backgroundColor:"#F0F5FA",
     borderRadius:s(10),
     height:vs(72),
     width:s(85),
     justifyContent:"center",
     alignItems:"center"
   } ,
   lable:{
     fontSize:s(14),
     color:"#464E57",
     textAlign:"center",
     marginTop:s(4)
   }
})