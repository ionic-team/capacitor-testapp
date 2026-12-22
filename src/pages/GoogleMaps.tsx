import {
  IonButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonContent,
  IonHeader,
  IonMenuButton,
  IonPage,
  IonTitle,
  IonToolbar,
  useIonViewDidEnter,
  useIonViewWillLeave,
} from '@ionic/react';
import { GoogleMap, MapType } from '@capacitor/google-maps';
import React, { useRef, useState } from 'react';

import useActionOutput from '../utils/useActionOutput';

// Web only: Android reads its key from AndroidManifest.xml (see README); iOS reads it from `apiKey` below as well.
// Provide it with VITE_GOOGLE_MAPS_API_KEY in a `.env.local` file.
const GOOGLE_MAPS_API_KEY: string =
  import.meta.env.VITE_GOOGLE_MAPS_API_KEY ?? '';
const LISBON = { lat: 38.7223, lng: -9.1393 };
const MAP_TYPES = [
  MapType.Normal,
  MapType.Hybrid,
  MapType.Satellite,
  MapType.Terrain,
];

// The native map is rendered behind the web view, so the DOM must be transparent while it is visible.
const TRANSPARENT_BODY_CLASS = 'google-map-active';

const GoogleMapsPage: React.FC = () => {
  const mapElement = useRef<HTMLElement>(null);
  const map = useRef<GoogleMap | null>(null);
  const mapTypeIndex = useRef(0);
  const [mapReady, setMapReady] = useState(false);
  const { output, setOutput, run } = useActionOutput();

  const createMap = async (): Promise<void> => {
    if (!mapElement.current) {
      return;
    }
    if (!GOOGLE_MAPS_API_KEY) {
      setOutput(
        'No Google Maps API key set (VITE_GOOGLE_MAPS_API_KEY). The map will not render.',
      );
    }
    document.body.classList.add(TRANSPARENT_BODY_CLASS);
    map.current = await GoogleMap.create({
      id: 'testapp-map',
      element: mapElement.current,
      apiKey: GOOGLE_MAPS_API_KEY,
      forceCreate: true,
      config: { center: LISBON, zoom: 11 },
    });
    await map.current.setOnMarkerClickListener(marker =>
      setOutput(`Marker clicked\n${JSON.stringify(marker, null, 2)}`),
    );
    await map.current.setOnMapClickListener(click =>
      setOutput(`Map clicked\n${JSON.stringify(click, null, 2)}`),
    );
    setMapReady(true);
  };

  const destroyMap = async (): Promise<void> => {
    document.body.classList.remove(TRANSPARENT_BODY_CLASS);
    setMapReady(false);
    const current = map.current;
    map.current = null;
    await current?.destroy();
  };

  useIonViewDidEnter(() => {
    run('create map', createMap);
  });

  useIonViewWillLeave(() => {
    destroyMap();
  });

  const withMap = (
    label: string,
    action: (current: GoogleMap) => Promise<unknown>,
  ) =>
    run(label, async () => {
      if (!map.current) {
        throw new Error('The map has not been created yet');
      }
      return action(map.current);
    });

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Google Maps</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="google-map-content">
        <capacitor-google-map
          ref={mapElement}
          style={{ display: 'inline-block', width: '100%', height: 320 }}
        ></capacitor-google-map>
        <IonCard>
          <IonCardContent>
            <IonButton
              expand="block"
              onClick={() => run('create map', createMap)}
            >
              {mapReady ? 'Re-create Map' : 'Create Map'}
            </IonButton>
            <IonButton
              expand="block"
              onClick={() =>
                withMap('addMarkers()', current =>
                  current.addMarkers([
                    {
                      coordinate: LISBON,
                      title: 'Lisbon',
                      snippet: 'Capacitor test marker',
                    },
                  ]),
                )
              }
            >
              Add Marker
            </IonButton>
            <IonButton
              expand="block"
              onClick={() =>
                withMap('addCircles()', current =>
                  current.addCircles([
                    {
                      center: LISBON,
                      radius: 3000,
                      strokeColor: '#3880ff',
                      fillColor: '#3880ff55',
                      strokeWeight: 2,
                    },
                  ]),
                )
              }
            >
              Add Circle
            </IonButton>
            <IonButton
              expand="block"
              onClick={() =>
                withMap('addPolylines()', current =>
                  current.addPolylines([
                    {
                      path: [
                        LISBON,
                        { lat: 38.75, lng: -9.0 },
                        { lat: 38.8, lng: -9.2 },
                      ],
                      strokeColor: '#eb445a',
                      strokeWeight: 4,
                    },
                  ]),
                )
              }
            >
              Add Polyline
            </IonButton>
            <IonButton
              expand="block"
              onClick={() =>
                withMap('setCamera()', current =>
                  current.setCamera({
                    coordinate: { lat: 41.1579, lng: -8.6291 },
                    zoom: 12,
                    animate: true,
                  }),
                )
              }
            >
              Move Camera To Porto
            </IonButton>
            <IonButton
              expand="block"
              onClick={() =>
                withMap('setMapType()', current => {
                  mapTypeIndex.current =
                    (mapTypeIndex.current + 1) % MAP_TYPES.length;
                  return current.setMapType(MAP_TYPES[mapTypeIndex.current]);
                })
              }
            >
              Cycle Map Type
            </IonButton>
            <IonButton
              expand="block"
              onClick={() =>
                withMap('enableTrafficLayer()', current =>
                  current.enableTrafficLayer(true),
                )
              }
            >
              Enable Traffic Layer
            </IonButton>
            <IonButton
              expand="block"
              onClick={() =>
                withMap('enableCurrentLocation()', current =>
                  current.enableCurrentLocation(true),
                )
              }
            >
              Show Current Location
            </IonButton>
            <IonButton
              expand="block"
              onClick={() =>
                withMap('getMapBounds()', current => current.getMapBounds())
              }
            >
              Get Map Bounds
            </IonButton>
          </IonCardContent>
        </IonCard>
        {output ? (
          <IonCard>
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
};

export default GoogleMapsPage;
