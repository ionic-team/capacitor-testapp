import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
} from '@ionic/react';
import { BackgroundRunner } from '@capacitor/background-runner';
import React, { useEffect } from 'react';

import PluginPage from '../components/PluginPage';
import useActionOutput from '../utils/useActionOutput';

// Must match `plugins.BackgroundRunner.label` in capacitor.config.ts; the event handlers live in public/runners/background.js.
const RUNNER_LABEL = 'com.capacitorjs.app.testapp.background';

const BackgroundRunnerPage: React.FC = () => {
  const { output, setOutput, run } = useActionOutput();

  useEffect(() => {
    const listener = BackgroundRunner.addListener(
      'backgroundRunnerNotificationReceived',
      event => {
        setOutput(
          `backgroundRunnerNotificationReceived\n${JSON.stringify(
            event,
            null,
            2,
          )}`,
        );
      },
    );
    return () => {
      listener.then(handle => handle.remove());
    };
  }, [setOutput]);

  const dispatch = (event: string, details: Record<string, unknown> = {}) =>
    run(`dispatchEvent(${event})`, () =>
      BackgroundRunner.dispatchEvent({ label: RUNNER_LABEL, event, details }),
    );

  return (
    <PluginPage title="Background Runner" output={output}>
      <IonCard>
        <IonCardHeader>
          <IonCardTitle>Permissions</IonCardTitle>
        </IonCardHeader>
        <IonCardContent>
          <IonButton
            expand="block"
            onClick={() =>
              run('checkPermissions()', () =>
                BackgroundRunner.checkPermissions(),
              )
            }
          >
            Check Permissions
          </IonButton>
          <IonButton
            expand="block"
            onClick={() =>
              run('requestPermissions(notifications)', () =>
                BackgroundRunner.requestPermissions({
                  apis: ['notifications'],
                }),
              )
            }
          >
            Request Notification Permission
          </IonButton>
        </IonCardContent>
      </IonCard>
      <IonCard>
        <IonCardHeader>
          <IonCardTitle>Runner events</IonCardTitle>
        </IonCardHeader>
        <IonCardContent>
          <p>
            The runner also fires on its own schedule while the app is in the
            background; use “Get runner state” afterwards to see how many times
            it ran.
          </p>
          <IonButton
            expand="block"
            onClick={() =>
              dispatch('testEcho', {
                message: 'hello from the webview',
                sentAt: new Date().toISOString(),
              })
            }
          >
            Dispatch Echo Event
          </IonButton>
          <IonButton expand="block" onClick={() => dispatch('testSchedule')}>
            Schedule Local Notification From Runner
          </IonButton>
          <IonButton expand="block" onClick={() => dispatch('getState')}>
            Get Runner State
          </IonButton>
        </IonCardContent>
      </IonCard>
    </PluginPage>
  );
};

export default BackgroundRunnerPage;
