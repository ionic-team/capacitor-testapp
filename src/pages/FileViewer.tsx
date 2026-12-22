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
import { Directory, Encoding, Filesystem } from '@capacitor/filesystem';
import { FileViewer } from '@capacitor/file-viewer';
import React, { useState } from 'react';

import PluginPage from '../components/PluginPage';
import useActionOutput from '../utils/useActionOutput';

const DEFAULT_DOCUMENT_URL =
  'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf';
const DEFAULT_MEDIA_URL =
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';
const LOCAL_FILE_NAME = 'file-viewer-test.txt';

const FileViewerPage: React.FC = () => {
  const { output, run } = useActionOutput();
  const [documentUrl, setDocumentUrl] = useState(DEFAULT_DOCUMENT_URL);
  const [mediaUrl, setMediaUrl] = useState(DEFAULT_MEDIA_URL);
  const [resourcePath, setResourcePath] = useState(
    'public/assets/ionitron.png',
  );

  const openLocalDocument = async () => {
    await Filesystem.writeFile({
      directory: Directory.Cache,
      path: LOCAL_FILE_NAME,
      data: 'Hello from the Capacitor Test App!',
      encoding: Encoding.UTF8,
    });
    const { uri } = await Filesystem.getUri({
      directory: Directory.Cache,
      path: LOCAL_FILE_NAME,
    });
    return FileViewer.openDocumentFromLocalPath({ path: uri });
  };

  return (
    <PluginPage title="File Viewer" output={output}>
      <IonCard>
        <IonCardHeader>
          <IonCardTitle>Documents</IonCardTitle>
        </IonCardHeader>
        <IonCardContent>
          <IonButton
            expand="block"
            onClick={() =>
              run('openDocumentFromLocalPath()', openLocalDocument)
            }
          >
            Open Local Text File
          </IonButton>
          <IonItem>
            <IonLabel position="stacked">Document URL</IonLabel>
            <IonInput
              value={documentUrl}
              onIonInput={e => setDocumentUrl(String(e.detail.value ?? ''))}
            />
          </IonItem>
          <IonButton
            expand="block"
            onClick={() =>
              run('openDocumentFromUrl()', () =>
                FileViewer.openDocumentFromUrl({ url: documentUrl }),
              )
            }
          >
            Open Document From URL
          </IonButton>
          <IonItem>
            <IonLabel position="stacked">App resource path</IonLabel>
            <IonInput
              value={resourcePath}
              onIonInput={e => setResourcePath(String(e.detail.value ?? ''))}
            />
          </IonItem>
          <IonButton
            expand="block"
            onClick={() =>
              run('openDocumentFromResources()', () =>
                FileViewer.openDocumentFromResources({ path: resourcePath }),
              )
            }
          >
            Open Document From Resources
          </IonButton>
        </IonCardContent>
      </IonCard>
      <IonCard>
        <IonCardHeader>
          <IonCardTitle>Media preview (iOS only)</IonCardTitle>
        </IonCardHeader>
        <IonCardContent>
          <IonItem>
            <IonLabel position="stacked">Media URL</IonLabel>
            <IonInput
              value={mediaUrl}
              onIonInput={e => setMediaUrl(String(e.detail.value ?? ''))}
            />
          </IonItem>
          <IonButton
            expand="block"
            onClick={() =>
              run('previewMediaContentFromUrl()', () =>
                FileViewer.previewMediaContentFromUrl({ url: mediaUrl }),
              )
            }
          >
            Preview Media From URL
          </IonButton>
        </IonCardContent>
      </IonCard>
    </PluginPage>
  );
};

export default FileViewerPage;
