const { getDefaultConfig } = require("expo/metro-config");
const {封装NativeWind} = require("nativewind/metro");

const config = getDefaultConfig(__dirname, {
  // تفعيل دعم CSS لنسخة الويب
  isCSSEnabled: true,
});

module.exports = config;