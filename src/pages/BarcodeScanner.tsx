import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
} from '@ionic/react';
import {
  CapacitorBarcodeScanner,
  CapacitorBarcodeScannerCameraDirection,
  CapacitorBarcodeScannerScanOrientation,
  CapacitorBarcodeScannerTypeHint,
} from '@capacitor/barcode-scanner';
import React from 'react';

import PluginPage from '../components/PluginPage';
import useActionOutput from '../utils/useActionOutput';

const BarcodeScannerPage: React.FC = () => {
  const { output, run } = useActionOutput();

  return (
    <PluginPage title="Barcode Scanner" output={output}>
      <IonCard>
        <IonCardHeader>
          <IonCardTitle>Scan</IonCardTitle>
        </IonCardHeader>
        <IonCardContent>
          <IonButton
            expand="block"
            onClick={() =>
              run('scanBarcode(ALL)', () =>
                CapacitorBarcodeScanner.scanBarcode({
                  hint: CapacitorBarcodeScannerTypeHint.ALL,
                  scanInstructions: 'Point the camera at a barcode',
                  cameraDirection: CapacitorBarcodeScannerCameraDirection.BACK,
                  scanOrientation:
                    CapacitorBarcodeScannerScanOrientation.ADAPTIVE,
                }),
              )
            }
          >
            Scan any barcode
          </IonButton>
          <IonButton
            expand="block"
            onClick={() =>
              run('scanBarcode(QR_CODE, scan button)', () =>
                CapacitorBarcodeScanner.scanBarcode({
                  hint: CapacitorBarcodeScannerTypeHint.QR_CODE,
                  scanButton: true,
                  scanText: 'Scan',
                  cameraDirection: CapacitorBarcodeScannerCameraDirection.BACK,
                }),
              )
            }
          >
            Scan QR code (with scan button)
          </IonButton>
          <IonButton
            expand="block"
            onClick={() =>
              run('scanBarcode(EAN_13, front camera)', () =>
                CapacitorBarcodeScanner.scanBarcode({
                  hint: CapacitorBarcodeScannerTypeHint.EAN_13,
                  cameraDirection: CapacitorBarcodeScannerCameraDirection.FRONT,
                }),
              )
            }
          >
            Scan EAN-13 (front camera)
          </IonButton>
        </IonCardContent>
      </IonCard>
    </PluginPage>
  );
};

export default BarcodeScannerPage;
