import {
  IonButtons,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonContent,
  IonHeader,
  IonMenuButton,
  IonPage,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import React from 'react';

interface PluginPageProps {
  readonly title: string;
  /** Text of the result card; the card is hidden while empty. */
  readonly output?: string;
  readonly children: React.ReactNode;
}

const PluginPage: React.FC<PluginPageProps> = ({ title, output, children }) => (
  <IonPage>
    <IonHeader>
      <IonToolbar>
        <IonButtons slot="start">
          <IonMenuButton />
        </IonButtons>
        <IonTitle>{title}</IonTitle>
      </IonToolbar>
    </IonHeader>
    <IonContent>
      {children}
      {output ? (
        <IonCard>
          <IonCardHeader>
            <IonCardTitle>Result</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <pre
              style={{
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word',
                margin: 0,
              }}
            >
              {output}
            </pre>
          </IonCardContent>
        </IonCard>
      ) : null}
    </IonContent>
  </IonPage>
);

export default PluginPage;
