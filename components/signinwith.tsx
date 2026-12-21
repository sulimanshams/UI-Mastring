import { StyleSheet, View, Image, Text, TouchableOpacity } from "react-native";
import React from "react";
import UserAavtar from "../components/UserAavtar";
import BackButton from "../components/BackButton";
import { vs, s } from "react-native-size-matters";
import {
  AppleIcon,
  FaceBookIcon,
  GoogleIcon,
  SendIcon,
} from "../assets/sendIcon";
import EvilIcons from "@expo/vector-icons/EvilIcons";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import AntDesign from "@expo/vector-icons/AntDesign";

const SignInWith = () => {
  return (
    <View style={{ alignItems: "center", justifyContent: "center" }}>
      <Text style={{ marginTop: s(40) }}>- OR Continue with -</Text>
      <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
        <TouchableOpacity style={styles.circle2}>
          <GoogleIcon />
        </TouchableOpacity>
        <TouchableOpacity style={styles.circle2}>
          <AppleIcon />
        </TouchableOpacity>

        <TouchableOpacity style={styles.circle2}>
          <FaceBookIcon />
        </TouchableOpacity>
      </View>
      <View style={styles.createAccount}>
        <Text style={styles.accountText}>Create An Account </Text>

        <TouchableOpacity>
          <Text style={styles.signUpText}>Sign Up</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default SignInWith;

const styles = StyleSheet.create({
  circle2: {
    width: s(54),
    height: s(54),
    borderWidth: s(1),
    borderColor: "#F83758",
    borderRadius: s(50),
    justifyContent: "center",
    alignItems: "center",
    margin: s(8),
    marginTop: s(20),
  },
  createAccount:{
    flexDirection:"row",
    alignItems:"center",
    justifyContent:"center",
    marginTop:s(25)
  },
  accountText:{
    color:"#575757",
    fontSize:s(14),
  },
  signUpText:{
     color: "#F83758",
    fontSize: s(13),
    fontWeight: "600",
    textDecorationLine: "underline",
  }
});
