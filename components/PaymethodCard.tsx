import { View, Text , StyleSheet , Image, TouchableOpacity} from 'react-native';
import React, { ReactNode } from 'react';
import BackButton from '../components/BackButton';
import { vs, s } from "react-native-size-matters";
import { CashIcon, CheckMark } from '../assets/sendIcon';


interface PaymentCardProps {
  isSelected?: boolean,
  icon:ReactNode,
  title:string,
  onPress: () => void
}

const PaymentCard : React.FC<PaymentCardProps> = ({isSelected  = false , title , icon , onPress}) => {
    return (
        <TouchableOpacity onPress={onPress} style={{width:s(85)}}>
          {isSelected && <View style={styles.checkMarkContainer}><CheckMark /></View>}
            <View style={[styles.card , isSelected && styles.selectedCard]}>
              {/* <CashIcon /> */}
              {icon}
            </View>
           <Text style={styles.lable}>{title}</Text>
        </TouchableOpacity>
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
   } ,
   selectedCard:{
    backgroundColor:"#fff",
    borderWidth:s(2),
    borderColor:"#FF7622",
     borderRadius:s(10),

   },
   checkMarkContainer:{
    height:s(24),
    width:s(24),
    borderRadius:s(12),
    borderWidth:s(2),
    borderColor:"#fff",
    backgroundColor:"#FF7622",
    position:"absolute",
    zIndex:1,
    top:s(-10),
    right:s(-10),
    justifyContent:"center",
    alignItems:"center"
   }
})