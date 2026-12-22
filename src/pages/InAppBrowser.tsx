import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonInput,
  IonItem,
  IonLabel,
} from '@ionic/react';
import {
  DefaultSystemBrowserOptions,
  DefaultWebViewOptions,
  InAppBrowser,
} from '@capacitor/inappbrowser';
import React, { useEffect, useState } from 'react';

import PluginPage from '../components/PluginPage';
import useActionOutput from '../utils/useActionOutput';

const InAppBrowserPage: React.FC = () => {
  const { output, setOutput, run } = useActionOutput();
  const [url, setUrl] = useState('https://capacitorjs.com');
  const [events, setEvents] = useState<string[]>([]);

  useEffect(() => {
    const log = (message: string) =>
      setEvents(previous => [
        ...previous,
        `${new Date().toLocaleTimeString()} ${message}`,
      ]);
    const handles = [
      InAppBrowser.addListener('browserClosed', () => log('browserClosed')),
      InAppBrowser.addListener('browserPageLoaded', () =>
        log('browserPageLoaded'),
      ),
      InAppBrowser.addListener('browserPageNavigationCompleted', data =>
        log(`browserPageNavigationCompleted: ${data.url}`),
      ),
    ];
    return () => {
      handles.forEach(handle => handle.then(listener => listener.remove()));
    };
  }, []);

  return (
    <PluginPage title="InAppBrowser" output={output}>
      <IonCard>
        <IonCardHeader>
          <IonCardTitle>Open</IonCardTitle>
        </IonCardHeader>
        <IonCardContent>
          <IonItem>
            <IonLabel position="stacked">URL</IonLabel>
            <IonInput
              value={url}
              onIonInput={e => setUrl(String(e.detail.value ?? ''))}
            />
          </IonItem>
          <IonButton
            expand="block"
            onClick={() =>
              run('openInWebView()', () =>
                InAppBrowser.openInWebView({
                  url,
                  options: DefaultWebViewOptions,
                }),
              )
            }
          >
            Open In Web View
          </IonButton>
          <IonButton
            expand="block"
            onClick={() =>
              run('openInSystemBrowser()', () =>
                InAppBrowser.openInSystemBrowser({
                  url,
                  options: DefaultSystemBrowserOptions,
                }),
              )
            }
          >
            Open In System Browser
          </IonButton>
          <IonButton
            expand="block"
            onClick={() =>
              run('openInExternalBrowser()', () =>
                InAppBrowser.openInExternalBrowser({ url }),
              )
            }
          >
            Open In External Browser
          </IonButton>
          <IonButton
            expand="block"
            color="danger"
            onClick={() => run('close()', () => InAppBrowser.close())}
          >
            Close
          </IonButton>
        </IonCardContent>
      </IonCard>
      <IonCard>
        <IonCardHeader>
          <IonCardTitle>Events</IonCardTitle>
        </IonCardHeader>
        <IonCardContent>
          {events.length > 0 ? (
            <ul>
              {events.map((event, index) => (
                <li key={index}>{event}</li>
              ))}
            </ul>
          ) : (
            <p>No events yet</p>
          )}
          <IonButton
            expand="block"
            fill="outline"
            onClick={() => {
              setEvents([]);
              setOutput('');
            }}
          >
            Clear
          </IonButton>
        </IonCardContent>
      </IonCard>
    </PluginPage>
  );
};

export default InAppBrowserPage;
