const pkg = require('./package.json');

const DARK_SPLASH_ANDROID_BACKGROUND = '#0f141b';

module.exports = () => {
  /**
   * App version number. Should be incremented as part of a release cycle.
   */
  const VERSION = pkg.version;

  return {
    expo: {
      name: 'mytravel-expo',
      slug: 'mytravel-expo',
      version: VERSION,
      orientation: 'portrait',
      icon: './assets/images/icon.png',
      scheme: 'myapp',
      userInterfaceStyle: 'automatic',
      newArchEnabled: true,
      assetBundlePatterns: ['**/*'],

      androidStatusBar: {
        barStyle: 'light-content',
        backgroundColor: '#00000000',
      },

      androidNavigationBar: {
        barStyle: 'light-content',
        backgroundColor: DARK_SPLASH_ANDROID_BACKGROUND,
      },

      android: {
        adaptiveIcon: {
          foregroundImage: './assets/images/adaptive-icon.png',
          backgroundColor: '#ffffff',
        },
        package: 'com.mfajarna.mytravelexpo',
      },

      web: {
        bundler: 'metro',
        output: 'static',
        favicon: './assets/images/favicon.png',
      },

      plugins: [
        'expo-router',
        [
          'expo-splash-screen',
          {
            image: './assets/images/splash-icon.png',
            imageWidth: 200,
            resizeMode: 'contain',
            backgroundColor: '#ffffff',
          },
        ],
      ],
      experiments: {
        typedRoutes: true,
      },

      extra: {
        openAIKey: process.env.API_OPEN_AI,
        router: {
          origin: false,
        },
        eas: {
          projectId: '0afd45b9-7b4f-4c1e-85f8-62fb99169a02',
        },
      },
      runtimeVersion: {
        policy: 'appVersion',
      },
      updates: {
        url: 'https://u.expo.dev/0afd45b9-7b4f-4c1e-85f8-62fb99169a02',
      },
    },
  };
};
