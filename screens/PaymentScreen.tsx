import { View, Text , StyleSheet , Image} from 'react-native';
import React from 'react';
import BackButton from '../components/BackButton';
import { vs, s } from "react-native-size-matters";
import PaymentCard from '../components/PaymethodCard';
import PaymentMethodsList from '../components/PaymentMethodList';
import CardBox from '../components/CardBox';
import AddButton from '../components/AddButton';


const PaymentScreen = () => {
    return (
        <View style={{flex:1 , paddingTop: vs(50)}}>
           <View style={{flexDirection: "row" , alignItems:"center", marginBottom : vs(37) , paddingHorizontal:s(16)}}>
             <BackButton />
             <Text style={{
                fontSize:s(17),
                color :"#181C2E",
                marginStart:s(18)
             }}>
                Payment
             </Text>
           </View>
           <View style={styles.PaymentBar}>
              <PaymentMethodsList />
           </View>
           <View style={{paddingHorizontal:s(16)}}>
            <CardBox />
            <AddButton />
           </View>
        </View>
    )
}

export default PaymentScreen;

const styles = StyleSheet.create({
  PaymentBar:{
   flexDirection:"row",
   
  }
})