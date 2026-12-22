/// <reference types="@capacitor/background-runner" />
/// <reference types="@capacitor/local-notifications" />
/// <reference types="@capacitor/push-notifications" />
/// <reference types="@capacitor/splash-screen" />

import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.capacitorjs.app.testappRMET4556',
  appName: 'capacitor-testapp',
  webDir: 'dist',
  plugins: {
    CapacitorCookies: {
      enabled: true,
    },
    CapacitorHttp: {
      enabled: true,
    },
    BackgroundRunner: {
      // Must match BGTaskSchedulerPermittedIdentifiers in ios/App/App/Info.plist
      label: 'com.capacitorjs.app.testapp.background',
      src: 'runners/background.js',
      event: 'testBackgroundTask',
      repeat: true,
      interval: 15,
      autoStart: true,
    },
    SplashScreen: {
      launchAutoHide: false,
    },
    LocalNotifications: {
      smallIcon: 'ic_stat_icon_config_sample',
      iconColor: '#CE0B7C',
    },
    PushNotifications: {
      presentationOptions: ["alert", "sound"]
    }
  },
};

export default config;
