import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonItem,
  IonLabel,
  IonTextarea,
} from '@ionic/react';
import { LocalLLM, SystemAvailabilityResponse } from '@capacitor/local-llm';
import React, { useEffect, useState } from 'react';

import PluginPage from '../components/PluginPage';
import useActionOutput from '../utils/useActionOutput';

const SESSION_ID = 'testapp-session';

const LocalLLMPage: React.FC = () => {
  const { output, run } = useActionOutput();
  const [prompt, setPrompt] = useState(
    'Explain what a Capacitor plugin is in one sentence.',
  );
  const [availability, setAvailability] =
    useState<SystemAvailabilityResponse | null>(null);

  useEffect(() => {
    const listener = LocalLLM.addListener(
      'systemAvailabilityChange',
      setAvailability,
    );
    return () => {
      listener.then(handle => handle.remove());
    };
  }, []);

  const checkAvailability = async () => {
    const response = await LocalLLM.systemAvailability();
    setAvailability(response);
    return response;
  };

  return (
    <PluginPage title="Local LLM" output={output}>
      <IonCard>
        <IonCardHeader>
          <IonCardTitle>
            Availability: {availability?.status ?? 'unknown'}
          </IonCardTitle>
        </IonCardHeader>
        <IonCardContent>
          <p>
            Needs Apple Intelligence (iOS 26+) or Gemini Nano (supported Android
            devices). Not available on web.
          </p>
          <IonButton
            expand="block"
            onClick={() => run('systemAvailability()', checkAvailability)}
          >
            Check Availability
          </IonButton>
          <IonButton
            expand="block"
            onClick={() => run('download()', () => LocalLLM.download())}
          >
            Download Model (Android)
          </IonButton>
          <IonButton
            expand="block"
            onClick={() =>
              run('warmup()', () => LocalLLM.warmup({ sessionId: SESSION_ID }))
            }
          >
            Warm Up
          </IonButton>
        </IonCardContent>
      </IonCard>
      <IonCard>
        <IonCardHeader>
          <IonCardTitle>Prompt</IonCardTitle>
        </IonCardHeader>
        <IonCardContent>
          <IonItem>
            <IonLabel position="stacked">Prompt</IonLabel>
            <IonTextarea
              value={prompt}
              autoGrow={true}
              onIonInput={e => setPrompt(String(e.detail.value ?? ''))}
            />
          </IonItem>
          <IonButton
            expand="block"
            onClick={() =>
              run('prompt()', () =>
                LocalLLM.prompt({
                  sessionId: SESSION_ID,
                  instructions: 'You are a concise assistant.',
                  prompt,
                  options: { temperature: 0.5, maximumOutputTokens: 128 },
                }),
              )
            }
          >
            Send Prompt (session)
          </IonButton>
          <IonButton
            expand="block"
            onClick={() =>
              run('endSession()', () =>
                LocalLLM.endSession({ sessionId: SESSION_ID }),
              )
            }
          >
            End Session
          </IonButton>
          <IonButton
            expand="block"
            onClick={() =>
              run('generateImage()', async () => {
                const { pngBase64Images } = await LocalLLM.generateImage({
                  prompt,
                  count: 1,
                });
                return {
                  generatedImages: pngBase64Images.length,
                  firstImageBase64Length: pngBase64Images[0]?.length ?? 0,
                };
              })
            }
          >
            Generate Image (iOS 18.4+)
          </IonButton>
        </IonCardContent>
      </IonCard>
    </PluginPage>
  );
};

export default LocalLLMPage;
