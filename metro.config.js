const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

config.resolver.extraNodeModules = {
  '@react-native-community/netinfo': require.resolve('@react-native-community/netinfo'),
  '@react-native-async-storage/async-storage': require.resolve('@react-native-async-storage/async-storage'),
  'react-native-get-random-values': require.resolve('react-native-get-random-values'),
  'fast-text-encoding': require.resolve('fast-text-encoding'),
};

module.exports = config;
