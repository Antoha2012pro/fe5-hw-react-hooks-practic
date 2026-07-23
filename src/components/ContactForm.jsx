import { useState } from "react";

const ContactForm = ({ onAddContact }) => {
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    const normalizedName = name.trim();
    const normalizedNumber = number.trim();

    if (!normalizedName || !normalizedNumber) {
      return;
    }

    const isAdded = onAddContact(
      normalizedName,
      normalizedNumber,
    );

    if (isAdded) {
      setName("");
      setNumber("");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex max-w-md flex-col gap-3 rounded-lg border p-4"
    >
      <label
        htmlFor="contact-name"
        className="font-medium"
      >
        Name
      </label>

      <input
        id="contact-name"
        type="text"
        name="name"
        value={name}
        onChange={(event) => setName(event.target.value)}
        pattern="^[a-zA-Zа-яА-Я]+(([' -][a-zA-Zа-яА-Я ])?[a-zA-Zа-яА-Я]*)*$"
        title="Name may contain only letters, apostrophe, dash and spaces. For example Adrian, Jacob Mercer, Charles de Batz de Castelmore d'Artagnan"
        required
        className="rounded-md border border-gray-500 px-2 py-1 outline-none"
      />

      <label
        htmlFor="contact-number"
        className="font-medium"
      >
        Number
      </label>

      <input
        id="contact-number"
        type="tel"
        name="number"
        value={number}
        onChange={(event) => setNumber(event.target.value)}
        pattern="\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}"
        title="Phone number must be digits and can contain spaces, dashes, parentheses and can start with +"
        required
        className="rounded-md border border-gray-500 px-2 py-1 outline-none"
      />

      <button
        type="submit"
        className="mt-2 self-start rounded-md bg-blue-500 px-4 py-2 font-medium text-white transition-opacity hover:cursor-pointer hover:opacity-80"
      >
        Add contact
      </button>
    </form>
  );
};

export default ContactForm;