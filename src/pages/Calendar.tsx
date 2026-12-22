import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
} from '@ionic/react';
import { Calendar } from '@capacitor/calendar';
import React from 'react';

import PluginPage from '../components/PluginPage';
import useActionOutput from '../utils/useActionOutput';

const HOUR_IN_MS = 60 * 60 * 1000;
const DAY_IN_MS = 24 * HOUR_IN_MS;
const TEST_EVENT_TITLE = 'Capacitor Test App event';

const CalendarPage: React.FC = () => {
  const { output, run } = useActionOutput();

  const createEvent = () => {
    const startDate = Date.now() + HOUR_IN_MS;
    return Calendar.createEvent({
      title: TEST_EVENT_TITLE,
      location: 'Somewhere',
      notes: 'Created by the Capacitor Test App',
      startDate,
      endDate: startDate + HOUR_IN_MS,
      firstReminderMinutes: 10,
    });
  };

  const createInteractiveEvent = () => {
    const startDate = Date.now() + 2 * HOUR_IN_MS;
    return Calendar.createEventInteractively({
      title: `${TEST_EVENT_TITLE} (interactive)`,
      startDate,
      endDate: startDate + HOUR_IN_MS,
    });
  };

  const findEvents = () =>
    Calendar.findEvents({
      startDate: Date.now() - DAY_IN_MS,
      endDate: Date.now() + 7 * DAY_IN_MS,
    });

  const modifyEvent = () =>
    Calendar.modifyEvent({
      filter: { title: TEST_EVENT_TITLE },
      newEvent: { title: `${TEST_EVENT_TITLE} (modified)` },
    });

  const deleteEvents = async () => {
    await Calendar.deleteEvent({ title: TEST_EVENT_TITLE });
    await Calendar.deleteEvent({ title: `${TEST_EVENT_TITLE} (modified)` });
  };

  return (
    <PluginPage title="Calendar" output={output}>
      <IonCard>
        <IonCardHeader>
          <IonCardTitle>Permissions</IonCardTitle>
        </IonCardHeader>
        <IonCardContent>
          <IonButton
            expand="block"
            onClick={() =>
              run('checkPermissions()', () => Calendar.checkPermissions())
            }
          >
            Check Permissions
          </IonButton>
          <IonButton
            expand="block"
            onClick={() =>
              run('requestPermissions()', () => Calendar.requestPermissions())
            }
          >
            Request Permissions
          </IonButton>
        </IonCardContent>
      </IonCard>
      <IonCard>
        <IonCardHeader>
          <IonCardTitle>Events</IonCardTitle>
        </IonCardHeader>
        <IonCardContent>
          <IonButton
            expand="block"
            onClick={() => run('createEvent()', createEvent)}
          >
            Create Event (in 1h)
          </IonButton>
          <IonButton
            expand="block"
            onClick={() =>
              run('createEventInteractively()', createInteractiveEvent)
            }
          >
            Create Event Interactively
          </IonButton>
          <IonButton
            expand="block"
            onClick={() => run('findEvents(next 7 days)', findEvents)}
          >
            Find Events (next 7 days)
          </IonButton>
          <IonButton
            expand="block"
            onClick={() => run('modifyEvent()', modifyEvent)}
          >
            Rename Test Event
          </IonButton>
          <IonButton
            expand="block"
            color="danger"
            onClick={() => run('deleteEvent()', deleteEvents)}
          >
            Delete Test Events
          </IonButton>
        </IonCardContent>
      </IonCard>
      <IonCard>
        <IonCardHeader>
          <IonCardTitle>Calendars</IonCardTitle>
        </IonCardHeader>
        <IonCardContent>
          <IonButton
            expand="block"
            onClick={() =>
              run('listCalendars()', () => Calendar.listCalendars())
            }
          >
            List Calendars
          </IonButton>
          <IonButton
            expand="block"
            onClick={() =>
              run('createCalendar()', () =>
                Calendar.createCalendar({
                  name: 'Capacitor Test',
                  color: '#3880ff',
                }),
              )
            }
          >
            Create Calendar
          </IonButton>
          <IonButton
            expand="block"
            color="danger"
            onClick={() =>
              run('deleteCalendar()', () =>
                Calendar.deleteCalendar({ name: 'Capacitor Test' }),
              )
            }
          >
            Delete Calendar
          </IonButton>
          <IonButton
            expand="block"
            onClick={() =>
              run('openCalendar()', () =>
                Calendar.openCalendar({ date: Date.now() }),
              )
            }
          >
            Open Calendar App
          </IonButton>
        </IonCardContent>
      </IonCard>
    </PluginPage>
  );
};

export default CalendarPage;
