import { images } from "@/constants/images";
import React from "react";
import { Image, ImageBackground, StyleSheet, Text, View } from "react-native";

const TabIcon = ({ focused, icon, title }: any) => {
  if (!focused) {
    return <Image source={icon} tintColor="#A8B5DB" className="w-5 h-5" />;
  }

  return (
    <ImageBackground
      source={images.highlight}
      
      className="flex flex-row w-full flex-1 min-w-[112px] min-h-16 overflow-hidden items-center justify-center mt-4 rounded-full"
    >
      <Image source={icon} tintColor="#151312" className="w-5 h-5" />
      <Text className="ml-2 text-secondary text-base font-semibold">
        {title}
      </Text>
    </ImageBackground>
  );
};


export default TabIcon;

const styles = StyleSheet.create({});
