// Babel config for Expo + NativeWind v4.
// NativeWind ships a Babel preset that rewrites className → style at compile time.
module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      ["babel-preset-expo", { jsxImportSource: "nativewind" }],
      "nativewind/babel",
    ],
  };
};
