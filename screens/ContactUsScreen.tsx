import { StyleSheet, View, Image, Text, Button } from "react-native";
import React from "react";
import UserAavtar from "../components/UserAavtar";
import BackButton from "../components/BackButton";
import { vs, s } from "react-native-size-matters";
import SendButton from "../components/SendButton";
import SocialCircle from "../components/SocailCircle";
import SocialSection from "../components/SocailSection";
import FontAwesome from '@expo/vector-icons/FontAwesome';
import AntDesign from '@expo/vector-icons/AntDesign';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import { useNavigation } from "@react-navigation/native";

const ContactUsScreen = () => {
const navigation = useNavigation();

  return (
    <View style={{ marginTop: 50, padding: vs(20) }}>
      <View style={styles.header}>
        <BackButton />
        <UserAavtar />
      </View>

      <Text style={styles.screentitle}>Contact US</Text>

      <View style={styles.socialSection}>
        <Text style={styles.socialTitile}>Social Media Platforms</Text>
        <SocialSection icon={<FontAwesome name="whatsapp" size={24} color="#178AD9" />} title="whatsApp" />
        <SocialSection icon={<AntDesign name="x" size={24} color="#178AD9" />} title="X" />
        <SocialSection icon={<FontAwesome6 name="instagram" size={24} color="#178AD9" />} title= "Instagarm"/>
        <SocialSection icon={<FontAwesome6 name="snapchat" size={24} color="#178AD9" />} title = "Snap Chat"/>
        <SocialSection icon={<FontAwesome6 name="tiktok" size={24} color="#178AD9" />}  title= "Tik Tok"/>
      </View>

      <Button title="next screen" onPress={() => navigation.navigate("MeditationScreen")}/>
    </View>
  );
};

export default ContactUsScreen;

const styles = StyleSheet.create({
  avatar: {
    height: 32,
    width: 32,
    borderRadius: 16,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  socialSection: {
    backgroundColor: "#F5F5FA",
    borderRadius: s(14),
    paddingHorizontal: s(18),
    paddingVertical: vs(15),
    marginTop: vs(22),
  },
  socialTitile: {
    fontSize: s(16),
    fontWeight: "semibold",
  },

  screentitle: {
    fontSize: s(30),
    fontWeight: "semibold",
    marginTop: vs(20),
    marginStart: s(19),
  },
});
