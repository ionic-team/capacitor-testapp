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
import { HealthFitness } from '@capacitor/health-fitness';
import React, { useState } from 'react';

import PluginPage from '../components/PluginPage';
import useActionOutput from '../utils/useActionOutput';

const DAY_IN_MS = 24 * 60 * 60 * 1000;

// The native date parser only accepts "yyyy-MM-dd'T'HH:mm:ssZ", so drop the milliseconds.
const toNativeDate = (date: Date): string =>
  `${date.toISOString().split('.')[0]}Z`;

// Keep in sync with the Health Connect permissions declared in android/healthfitness.config.json.
const REQUESTED_PERMISSIONS = [
  { Variable: 'STEPS', AccessType: 'READWRITE' },
  { Variable: 'WEIGHT', AccessType: 'READWRITE' },
  { Variable: 'HEART_RATE', AccessType: 'READ' },
  { Variable: 'SLEEP', AccessType: 'READ' },
  { Variable: 'DISTANCE', AccessType: 'READ' },
  { Variable: 'CALORIES_BURNED', AccessType: 'READ' },
];

const accessDescriptor = (isActive: boolean): string =>
  JSON.stringify({ IsActive: isActive, AccessType: 'READWRITE' });

const HealthFitnessPage: React.FC = () => {
  const { output, run } = useActionOutput();
  const [jobId, setJobId] = useState('');

  const requestPermissions = () =>
    HealthFitness.requestHealthPermissions({
      customPermissions: JSON.stringify(REQUESTED_PERMISSIONS),
      allVariables: accessDescriptor(false),
      fitnessVariables: accessDescriptor(false),
      healthVariables: accessDescriptor(false),
      profileVariables: accessDescriptor(false),
      workoutVariables: accessDescriptor(false),
    });

  const getStepsLastWeek = async () => {
    const { results, resultDataPoints, warning } = await HealthFitness.getData({
      parameters: JSON.stringify({
        Variable: 'STEPS',
        StartDate: toNativeDate(new Date(Date.now() - 7 * DAY_IN_MS)),
        EndDate: toNativeDate(new Date(Date.now() + DAY_IN_MS)),
        TimeUnit: 'DAY',
        OperationType: 'SUM',
        TimeUnitLength: 1,
        AdvancedQueryReturnType: 'ALL_DATA',
        AdvancedQueryResultType: 'RAW_DATA',
      }),
    });
    return { results: JSON.parse(results ?? '[]'), resultDataPoints, warning };
  };

  const getWorkouts = async () => {
    const { results } = await HealthFitness.getWorkoutData({
      parameters: JSON.stringify({
        WorkoutTypeVariables: [],
        StartDate: toNativeDate(new Date(Date.now() - 7 * DAY_IN_MS)),
        EndDate: toNativeDate(new Date(Date.now() + DAY_IN_MS)),
      }),
    });
    return JSON.parse(results);
  };

  const setStepsJob = () =>
    HealthFitness.setBackgroundJob({
      parameters: JSON.stringify({
        Variable: 'STEPS',
        TimeUnit: 'DAY',
        TimeUnitGrouping: 1,
        NotificationFrequency: 'DAY',
        NotificationFrequencyGrouping: 1,
        JobFrequency: 'DAY',
        Condition: 'HIGHER',
        Value: 100,
        NotificationHeader: 'Goal reached!',
        NotificationBody: "You've taken over 100 steps today.",
      }),
    });

  const listJobs = async () => {
    const { jobs } = await HealthFitness.listBackgroundJobs();
    return JSON.parse(jobs);
  };

  return (
    <PluginPage title="Health & Fitness" output={output}>
      <IonCard>
        <IonCardHeader>
          <IonCardTitle>Permissions</IonCardTitle>
        </IonCardHeader>
        <IonCardContent>
          <p>
            Call this first. Uses HealthKit on iOS and Health Connect on
            Android. Not available on web.
          </p>
          <IonButton
            expand="block"
            onClick={() =>
              run('requestHealthPermissions()', requestPermissions)
            }
          >
            Request Health Permissions
          </IonButton>
          <IonButton
            expand="block"
            onClick={() =>
              run('openHealthConnect()', () =>
                HealthFitness.openHealthConnect(),
              )
            }
          >
            Open Health Connect (Android)
          </IonButton>
          <IonButton
            expand="block"
            color="danger"
            onClick={() =>
              run('disconnectFromHealthConnect()', () =>
                HealthFitness.disconnectFromHealthConnect(),
              )
            }
          >
            Disconnect From Health Connect (Android)
          </IonButton>
        </IonCardContent>
      </IonCard>
      <IonCard>
        <IonCardHeader>
          <IonCardTitle>Read / Write</IonCardTitle>
        </IonCardHeader>
        <IonCardContent>
          <IonButton
            expand="block"
            onClick={() => run('getData(STEPS, 7 days)', getStepsLastWeek)}
          >
            Get Steps (last 7 days)
          </IonButton>
          <IonButton
            expand="block"
            onClick={() =>
              run('getLastRecord(STEPS)', () =>
                HealthFitness.getLastRecord({ variable: 'STEPS' }),
              )
            }
          >
            Get Last Steps Record
          </IonButton>
          <IonButton
            expand="block"
            onClick={() =>
              run('writeData(WEIGHT, 75)', () =>
                HealthFitness.writeData({ variable: 'WEIGHT', value: 75 }),
              )
            }
          >
            Write Weight (75 kg)
          </IonButton>
          <IonButton
            expand="block"
            onClick={() => run('getWorkoutData()', getWorkouts)}
          >
            Get Workouts (iOS only)
          </IonButton>
        </IonCardContent>
      </IonCard>
      <IonCard>
        <IonCardHeader>
          <IonCardTitle>Background jobs (iOS only)</IonCardTitle>
        </IonCardHeader>
        <IonCardContent>
          <p>
            Disabled on Android (disableBackgroundJobs in
            android/healthfitness.config.json), so these calls will fail there.
          </p>
          <IonButton
            expand="block"
            onClick={() => run('setBackgroundJob(STEPS > 100)', setStepsJob)}
          >
            Set Steps Job
          </IonButton>
          <IonButton
            expand="block"
            onClick={() => run('listBackgroundJobs()', listJobs)}
          >
            List Jobs
          </IonButton>
          <IonItem>
            <IonLabel position="stacked">Job id</IonLabel>
            <IonInput
              value={jobId}
              onIonInput={e => setJobId(String(e.detail.value ?? ''))}
            />
          </IonItem>
          <IonButton
            expand="block"
            color="danger"
            onClick={() =>
              run('deleteBackgroundJob()', () =>
                HealthFitness.deleteBackgroundJob({ id: jobId }),
              )
            }
          >
            Delete Job
          </IonButton>
        </IonCardContent>
      </IonCard>
    </PluginPage>
  );
};

export default HealthFitnessPage;
