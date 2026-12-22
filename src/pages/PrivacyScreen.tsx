import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
} from '@ionic/react';
import { PrivacyScreen } from '@capacitor/privacy-screen';
import React from 'react';

import PluginPage from '../components/PluginPage';
import useActionOutput from '../utils/useActionOutput';

const PrivacyScreenPage: React.FC = () => {
  const { output, run } = useActionOutput();

  return (
    <PluginPage title="Privacy Screen" output={output}>
      <IonCard>
        <IonCardHeader>
          <IonCardTitle>Privacy screen</IonCardTitle>
        </IonCardHeader>
        <IonCardContent>
          <p>
            Enable it, then open the app switcher (or try a screenshot on
            Android) to check that the content is hidden.
          </p>
          <IonButton
            expand="block"
            onClick={() => run('enable()', () => PrivacyScreen.enable())}
          >
            Enable (defaults)
          </IonButton>
          <IonButton
            expand="block"
            onClick={() =>
              run('enable(dim + dark blur)', () =>
                PrivacyScreen.enable({
                  android: {
                    dimBackground: true,
                    preventScreenshots: true,
                    privacyModeOnActivityHidden: 'dim',
                  },
                  ios: { blurEffect: 'dark' },
                }),
              )
            }
          >
            Enable (dim / dark blur)
          </IonButton>
          <IonButton
            expand="block"
            onClick={() => run('disable()', () => PrivacyScreen.disable())}
          >
            Disable
          </IonButton>
          <IonButton
            expand="block"
            onClick={() => run('isEnabled()', () => PrivacyScreen.isEnabled())}
          >
            Is Enabled?
          </IonButton>
        </IonCardContent>
      </IonCard>
    </PluginPage>
  );
};

export default PrivacyScreenPage;
