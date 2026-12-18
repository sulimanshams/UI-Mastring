import {
  StyleSheet,
  View,
  Image,
  Text,
  TouchableOpacity,
  FlatList,
} from "react-native";
import React, { useState } from "react";
import { s , vs} from "react-native-size-matters";
import Entypo from "@expo/vector-icons/Entypo";
import {
  CashIcon,
  MasterCardIcon,
  PaypalIcon,
  VisaIcon,
} from "../assets/sendIcon";
import PaymentCard from "./PaymethodCard";

const paymentMethods = [
  { label: "Cash", icon: <CashIcon /> },
  { label: "Visa", icon: <VisaIcon /> },
  { label: "MasterCard", icon: <MasterCardIcon /> },
  { label: "Paypal", icon: <PaypalIcon /> },
];

const PaymentMethodsList = () => {


    const [selectedMethod , setSelectedMethod] = useState("");


  return (
    <View>
      <FlatList
        data={paymentMethods}
        keyExtractor={(item) => item.label}
        renderItem={({ item }) => (
          <PaymentCard title={item.label} icon={item.icon}  onPress={() => setSelectedMethod(item.label)} isSelected={selectedMethod === item.label}/>
        )}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{gap:s(16) , paddingHorizontal:s(16) , paddingTop:vs(15)}}
      />
    </View>
  );
};

export default PaymentMethodsList;

const styles = StyleSheet.create({});
