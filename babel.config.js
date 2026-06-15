module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./src'],
        extensions: ['.ios.ts', '.android.ts', '.ts', '.ios.tsx', '.android.tsx', '.tsx', '.json'],
        alias: {
          '@app': './src/app',
          '@modules': './src/modules',
          '@components': './src/components',
          '@services': './src/services',
          '@theme': './src/theme',
          '@localization': './src/localization',
          '@hooks': './src/hooks',
          '@utils': './src/utils',
          '@shared-types': './src/types',
          '@assets': './src/assets',
        },
      },
    ],
    'react-native-reanimated/plugin',
  ],
};
