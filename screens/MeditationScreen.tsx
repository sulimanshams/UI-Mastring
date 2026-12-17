import { View, Text, StyleSheet, Image, FlatList } from "react-native";
import { vs, s } from "react-native-size-matters";
import React from "react";
import TopTabs from "../components/TopTabs";
import MeditationCard from "../components/MeditationCards";
import { dummyData } from "../data/13. data";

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

      <FlatList
        data={dummyData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MeditationCard
            imageURL={item.image}
            title={item.title}
            date={item.date}
          />
        )}
        showsVerticalScrollIndicator={false}
        numColumns={2}
        columnWrapperStyle ={{
          marginBottom:vs(16),
          justifyContent:"space-between"
        }}
        contentContainerStyle={{
          paddingBottom:vs(150),
          paddingTop:vs(24)
        }}
      />
    </View>
  );
};

export default MeditationScreen;

const styles = StyleSheet.create({});
