import { useState } from "react";
import "./App.css";
import { nanoid } from "nanoid";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";
import Filter from "./components/Filter";
import useLocalStorage from "./shared/hooks/useLocalStorage";

const initialContacts = [
  {
    id: "id-1",
    name: "Rosie Simpson",
    number: "459-12-56",
  },
  {
    id: "id-2",
    name: "Hermione Kline",
    number: "443-89-12",
  },
  {
    id: "id-3",
    name: "Eden Clements",
    number: "645-17-79",
  },
  {
    id: "id-4",
    name: "Annie Copeland",
    number: "227-91-26",
  },
];

const App = () => {
  const [contacts, setContacts] = useLocalStorage(
    "phonebook-contacts",
    initialContacts,
  );

  const [filter, setFilter] = useState("");

  const addContact = (name, number) => {
    const normalizedName = name.toLowerCase().trim();

    const isDuplicate = contacts.some(
      (contact) => contact.name.toLowerCase().trim() === normalizedName,
    );

    if (isDuplicate) {
      alert(`${name} is already in contacts`);
      return false;
    }

    const newContact = {
      id: nanoid(),
      name: name.trim(),
      number: number.trim(),
    };

    setContacts((previousContacts) => [...previousContacts, newContact]);

    return true;
  };

  const deleteContact = (contactId) => {
    setContacts((previousContacts) =>
      previousContacts.filter((contact) => contact.id !== contactId),
    );
  };

  const normalizedFilter = filter.toLowerCase().trim();

  const filteredContacts = contacts.filter((contact) =>
    contact.name.toLowerCase().includes(normalizedFilter),
  );

  return (
    <main className="mx-auto flex max-w-xl flex-col gap-6 p-6">
      <h1 className="text-3xl font-bold">Phonebook</h1>

      <ContactForm onAddContact={addContact} />

      <div className="flex flex-col gap-4">
        <h2 className="text-2xl font-bold">Contacts</h2>

        <Filter value={filter} onChange={setFilter} />

        <ContactList
          contacts={filteredContacts}
          onDeleteContact={deleteContact}
        />
      </div>
    </main>
  );
};

export default App;
