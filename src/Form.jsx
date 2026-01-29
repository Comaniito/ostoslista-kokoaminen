import { useState } from "react";

const Form = ({ onAddItem }) => {
  const [value, setValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (value.trim() === "") return;

    onAddItem(value);
    setValue("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Lisää ostos"
      />
      <button type="submit">Lisää</button>
    </form>
  );
};

export default Form;