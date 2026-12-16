import { StyleSheet, View, Image, Text, TouchableOpacity } from "react-native";
import React, { useState } from "react";
import { vs, s } from "react-native-size-matters";

const tabsArray = ["Live", "Recorded"];

const ACTIVE_BG = "#75563B";
const ACTVIVE_TEXT = "#FFFFFF";
const INACTIVE_TEXT = "#2C2016";

const TopTabs = () => {
  const [activeTab, setActiveTab] = useState("Live");

  return (
    <View style={styles.container}>
      {tabsArray.map((tabName) => (
        <TouchableOpacity
          key={tabName}
          style={[
            styles.tabButtons,
            activeTab === tabName && { backgroundColor: ACTIVE_BG },
          ]}
          onPress={() => setActiveTab(tabName)}
        >
          <Text
            style={
              activeTab === tabName ? styles.activeTab : styles.InActiveTab
            }
          >
            {tabName}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default TopTabs;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#F5F5F4",
    borderRadius: s(12),
    height: vs(48),
    flexDirection: "row",
    alignItems: "center",
    padding: s(4),
  },
  tabButtons: {
    height: vs(32),
    flex: 1,
    borderRadius: s(8),
    justifyContent: "center",
    alignItems: "center",
  },

  activeTab: {
    color: ACTVIVE_TEXT,
    fontSize: s(14),
    fontWeight: "semibold",
  },

  InActiveTab: {
    color: INACTIVE_TEXT,
    fontSize: s(14),
  },
});
