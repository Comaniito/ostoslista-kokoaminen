import { useState } from "react";
import Form from "./Form";
import ItemList from "./ItemList";

const ShoppingList = () => {
  const [items, setItems] = useState([]);

  const addItem = (text) => {
    const newItem = {
      id: Date.now(),
      text: text,
    };
    setItems([...items, newItem]);
  };

  const removeItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  return (
    <div>
      <Form onAddItem={addItem} />
      <ItemList items={items} onRemoveItem={removeItem} />
    </div>
  );
};

export default ShoppingList;