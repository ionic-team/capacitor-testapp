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
import { Directory, Filesystem } from '@capacitor/filesystem';
import { FileTransfer } from '@capacitor/file-transfer';
import React, { useEffect, useState } from 'react';

import PluginPage from '../components/PluginPage';
import useActionOutput from '../utils/useActionOutput';

const DOWNLOAD_FILE_NAME = 'file-transfer-test.pdf';
const DEFAULT_DOWNLOAD_URL =
  'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf';
const DEFAULT_UPLOAD_URL = 'https://httpbin.org/post';

const FileTransferPage: React.FC = () => {
  const { output, setOutput, run } = useActionOutput();
  const [downloadUrl, setDownloadUrl] = useState(DEFAULT_DOWNLOAD_URL);
  const [uploadUrl, setUploadUrl] = useState(DEFAULT_UPLOAD_URL);
  const [progress, setProgress] = useState('');

  useEffect(() => {
    const listener = FileTransfer.addListener('progress', status => {
      setProgress(
        `${status.type}: ${status.bytes} / ${
          status.lengthComputable ? status.contentLength : '?'
        } bytes`,
      );
    });
    return () => {
      listener.then(handle => handle.remove());
    };
  }, []);

  const download = async () => {
    const { uri } = await Filesystem.getUri({
      directory: Directory.Cache,
      path: DOWNLOAD_FILE_NAME,
    });
    return FileTransfer.downloadFile({
      url: downloadUrl,
      path: uri,
      progress: true,
    });
  };

  const upload = async () => {
    const { uri } = await Filesystem.getUri({
      directory: Directory.Cache,
      path: DOWNLOAD_FILE_NAME,
    });
    return FileTransfer.uploadFile({
      url: uploadUrl,
      path: uri,
      fileKey: 'file',
      mimeType: 'application/pdf',
      progress: true,
    });
  };

  return (
    <PluginPage title="File Transfer" output={output}>
      <IonCard>
        <IonCardHeader>
          <IonCardTitle>Download</IonCardTitle>
        </IonCardHeader>
        <IonCardContent>
          <IonItem>
            <IonLabel position="stacked">URL</IonLabel>
            <IonInput
              value={downloadUrl}
              onIonInput={e => setDownloadUrl(String(e.detail.value ?? ''))}
            />
          </IonItem>
          <IonButton
            expand="block"
            onClick={() => run('downloadFile()', download)}
          >
            Download to Cache
          </IonButton>
        </IonCardContent>
      </IonCard>
      <IonCard>
        <IonCardHeader>
          <IonCardTitle>Upload (the downloaded file)</IonCardTitle>
        </IonCardHeader>
        <IonCardContent>
          <IonItem>
            <IonLabel position="stacked">URL</IonLabel>
            <IonInput
              value={uploadUrl}
              onIonInput={e => setUploadUrl(String(e.detail.value ?? ''))}
            />
          </IonItem>
          <IonButton expand="block" onClick={() => run('uploadFile()', upload)}>
            Upload
          </IonButton>
        </IonCardContent>
      </IonCard>
      <IonCard>
        <IonCardHeader>
          <IonCardTitle>Progress</IonCardTitle>
        </IonCardHeader>
        <IonCardContent>
          <p>{progress || 'No transfer yet'}</p>
          <IonButton
            expand="block"
            color="danger"
            onClick={() =>
              run('delete cached file', () =>
                Filesystem.deleteFile({
                  directory: Directory.Cache,
                  path: DOWNLOAD_FILE_NAME,
                }),
              )
            }
          >
            Delete Downloaded File
          </IonButton>
          <IonButton
            expand="block"
            fill="outline"
            onClick={() => {
              setProgress('');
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

export default FileTransferPage;
