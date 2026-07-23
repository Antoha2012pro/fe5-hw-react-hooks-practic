const ContactListItem = ({
  contact,
  onDeleteContact,
}) => {
  return (
    <li className="flex items-center justify-between gap-4 rounded-md border p-2">
      <div>
        <span className="font-medium">
          {contact.name}:
        </span>{" "}

        <a
          href={`tel:${contact.number}`}
          className="hover:opacity-60"
        >
          {contact.number}
        </a>
      </div>

      <button
        type="button"
        onClick={() => onDeleteContact(contact.id)}
        className="rounded bg-red-300 px-3 py-1 transition-colors hover:cursor-pointer hover:bg-red-600 hover:text-white"
      >
        Delete
      </button>
    </li>
  );
};

export default ContactListItem;