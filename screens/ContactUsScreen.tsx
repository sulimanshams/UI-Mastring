import { StyleSheet, View, Image, Text } from "react-native";
import React from "react";
import UserAavtar from "../components/UserAavtar";
import BackButton from "../components/BackButton";
import { vs, s } from "react-native-size-matters";
import SendButton from "../components/SendButton";
import SocialCircle from "../components/SocailCircle";
import SocialSection from "../components/SocailSection";

const ContactUsScreen = () => {
  return (
    <View style={{ marginTop: 50, padding: vs(20) }}>
      <View style={styles.header}>
        <BackButton />
        <UserAavtar />
      </View>

      <Text style={styles.screentitle}>Contact US</Text>

      <View style={styles.socialSection}>
        <Text style={styles.socialTitile}>Social Media Platforms</Text>
        <SocialSection />
        <SocialSection />
        <SocialSection />
        <SocialSection />
        <SocialSection />
      </View>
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
