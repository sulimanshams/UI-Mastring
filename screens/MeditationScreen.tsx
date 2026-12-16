import { View, Text, StyleSheet, Image } from "react-native";
import { vs, s } from "react-native-size-matters";
import React from "react";
import TopTabs from "../components/TopTabs";
import MeditationCard from "../components/MeditationCards";

const MeditationScreen = () => {
  return (
    <View
      style={{
        paddingTop: vs(50),
        paddingHorizontal: s(16),
      }}
    >
      <Text
        style={{
          fontSize: s(20),
          fontWeight: "semibold",
          color: "#1D150F",
          marginBottom: vs(6),
        }}
      >
        Meditations
      </Text>
      <Text
        style={{
          fontSize: s(14),
          color: "#2C2016",
          marginBottom: vs(16),
        }}
      >
        Places for meditations
      </Text>
      <TopTabs />
      <MeditationCard />
    </View>
  );
};

export default MeditationScreen;

const styles = StyleSheet.create({});
