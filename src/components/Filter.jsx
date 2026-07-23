const Filter = ({ value, onChange }) => {
  return (
    <div className="flex flex-col gap-1">
      <label
        htmlFor="contacts-filter"
        className="font-medium"
      >
        Find contacts by name
      </label>

      <input
        id="contacts-filter"
        type="text"
        name="filter"
        placeholder="Enter contact name"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="max-w-xs rounded-md border border-gray-500 px-2 py-1 outline-none"
      />
    </div>
  );
};

export default Filter;