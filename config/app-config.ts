import Constants from 'expo-constants';

export const APP_CONFIG = {
  openAIKey: Constants?.expoConfig?.extra?.openAIKey ?? '',
};
