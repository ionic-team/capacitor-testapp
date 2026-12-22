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
import { Contacts } from '@capacitor/contacts';
import React, { useState } from 'react';

import PluginPage from '../components/PluginPage';
import useActionOutput from '../utils/useActionOutput';

const ContactsPage: React.FC = () => {
  const { output, run } = useActionOutput();
  const [filter, setFilter] = useState('');
  const [contactId, setContactId] = useState('');

  const findContacts = () =>
    Contacts.find({
      fields: ['displayName', 'phoneNumbers', 'emails'],
      filter: filter || undefined,
      multiple: true,
    });

  const saveContact = async () => {
    const contact = await Contacts.save({
      contact: {
        name: { givenName: 'Capacitor', familyName: 'Test' },
        phoneNumbers: [{ type: 'mobile', value: '+351000000000' }],
        emails: [{ type: 'work', value: 'capacitor.test@example.com' }],
      },
    });
    if (contact.id) {
      setContactId(contact.id);
    }
    return contact;
  };

  const pickContact = async () => {
    const contact = await Contacts.pickContact();
    if (contact.id) {
      setContactId(contact.id);
    }
    return contact;
  };

  return (
    <PluginPage title="Contacts" output={output}>
      <IonCard>
        <IonCardHeader>
          <IonCardTitle>Find</IonCardTitle>
        </IonCardHeader>
        <IonCardContent>
          <IonItem>
            <IonLabel position="stacked">Filter</IonLabel>
            <IonInput
              value={filter}
              placeholder="Name to search"
              onIonInput={e => setFilter(String(e.detail.value ?? ''))}
            />
          </IonItem>
          <IonButton expand="block" onClick={() => run('find()', findContacts)}>
            Find Contacts
          </IonButton>
        </IonCardContent>
      </IonCard>
      <IonCard>
        <IonCardHeader>
          <IonCardTitle>Create / Remove</IonCardTitle>
        </IonCardHeader>
        <IonCardContent>
          <IonButton expand="block" onClick={() => run('save()', saveContact)}>
            Save Test Contact
          </IonButton>
          <IonItem>
            <IonLabel position="stacked">Contact id</IonLabel>
            <IonInput
              value={contactId}
              onIonInput={e => setContactId(String(e.detail.value ?? ''))}
            />
          </IonItem>
          <IonButton
            expand="block"
            color="danger"
            onClick={() =>
              run('remove()', () => Contacts.remove({ id: contactId }))
            }
          >
            Remove Contact
          </IonButton>
        </IonCardContent>
      </IonCard>
      <IonCard>
        <IonCardHeader>
          <IonCardTitle>Pickers (no permission needed)</IonCardTitle>
        </IonCardHeader>
        <IonCardContent>
          <IonButton
            expand="block"
            onClick={() => run('pickContact()', pickContact)}
          >
            Pick Contact
          </IonButton>
          <IonButton
            expand="block"
            onClick={() =>
              run('pickContactField(phone)', () =>
                Contacts.pickContactField({ field: 'phone' }),
              )
            }
          >
            Pick Phone Number
          </IonButton>
          <IonButton
            expand="block"
            onClick={() =>
              run('pickContactField(email)', () =>
                Contacts.pickContactField({ field: 'email' }),
              )
            }
          >
            Pick Email
          </IonButton>
          <IonButton
            expand="block"
            onClick={() =>
              run('pickContactField(address)', () =>
                Contacts.pickContactField({ field: 'address' }),
              )
            }
          >
            Pick Address
          </IonButton>
        </IonCardContent>
      </IonCard>
    </PluginPage>
  );
};

export default ContactsPage;
