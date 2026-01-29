const ItemList = ({ items, onRemoveItem }) => {
  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>
          {item.text}
          <button onClick={() => onRemoveItem(item.id)}>Poista</button>
        </li>
      ))}
    </ul>
  );
};

export default ItemList;