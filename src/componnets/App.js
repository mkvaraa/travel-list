import { useState } from "react";
import Logo from "./Logo";
import Form from "./Form";
import PackingList from "./PackingList";
import Stats from "./Stats";

export default function App() {
  const [items, setItesm] = useState([]);

  function handleAddItems(item) {
    setItesm((items) => [...items, item]);
  }

  function handleDekeleItem(id) {
    setItesm((items) => items.filter((item) => item.id !== id));
  }

  function handleToggleItem(id) {
    setItesm((items) =>
      items.map((item) =>
        item.id === id ? { ...item, packed: !item.packed } : item
      )
    );
  }

  function handleClearList() {
    const confirmed = window.confirm(
      "Are you sure you want to delete all utems?"
    );
    confirmed && setItesm([]);
  }

  return (
    <div className="app">
      <Logo />
      <Form onAddItems={handleAddItems} />
      <PackingList
        items={items}
        onDeleteItem={handleDekeleItem}
        onToggleItem={handleToggleItem}
        onClearList={handleClearList}
      />
      <Stats items={items} />
    </div>
  );
}
