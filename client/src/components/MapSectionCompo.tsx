import React from "react";
import { StyleSheet, View, Text, TouchableOpacity } from "react-native";
import { WebView } from "react-native-webview";

export default function MapSectionCompo() {
  const latitude = 28.6139;   // New Delhi
  const longitude = 77.2090;
  const zoom = 13;

  return (
    <>
      <View className="flex-1 bg-light">
        <View>
          <WebView
            source={{
              uri: `https://www.openstreetmap.org/export/embed.html?bbox=${longitude - 0.05},${latitude - 0.05},${longitude + 0.05},${latitude + 0.05}&layer=mapnik&marker=${latitude},${longitude}`
            }}
            style={styles.map}
          />
        </View>
        <View className="my-3">
          <Text>Select Nearset <Text className="text-accent font-semibold">Preeswala</Text></Text>
        </View>
        <View className="bg-accent py-3 rounded-lg">
          <TouchableOpacity>
            <Text className="text-center text-light font-semibold text-lg">Select</Text>
          </TouchableOpacity>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  map: {
    width: 350,
    height: 250,
    borderRadius: 10,
  },
});
