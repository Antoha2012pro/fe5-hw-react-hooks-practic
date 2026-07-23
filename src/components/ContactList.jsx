import ContactListItem from "./ContactListItem";

const ContactList = ({ contacts, onDeleteContact }) => {
  if (contacts.length === 0) {
    return (
      <p className="text-gray-500">
        Contacts not found
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-2">
      {contacts.map((contact) => (
        <ContactListItem
          key={contact.id}
          contact={contact}
          onDeleteContact={onDeleteContact}
        />
      ))}
    </ul>
  );
};

export default ContactList;