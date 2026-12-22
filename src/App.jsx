import { useEffect, useState } from 'react';
import ItemList from './components/ItemList';
import ItemDetail from './components/ItemDetail';
import AddItemForm from './components/AddItemForm';

export default function App() {
  
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState('loading'); // 'loading' | 'error' | 'ready'
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    async function loadItems() {
      try {
        const res = await fetch('/api/items');
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        setItems(await res.json());
        setStatus('ready');
      } catch {
        setStatus('error');
      }
    }
    loadItems();
  }, []);

  async function addItem(name) {
    const res = await fetch('/api/items', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name })
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const created = await res.json();
    setItems((current) => [...current, created]);
  }

  let view;
  if (status === 'loading') {
    view = <p role="status">Loading…</p>;
  } else if (status === 'error') {
    view = <p role="alert">Something went wrong. Please try again later.</p>;
  } else if (selectedItem) {
    view = <ItemDetail item={selectedItem} onBack={() => setSelectedItem(null)} />;
  } else {
    view = (
      <>
        <AddItemForm onAdd={addItem} />
        <ItemList items={items} onSelect={setSelectedItem} />
      </>
    );
  }

  return (
    <div>
      <h1>Items</h1>
      {view}
    </div>
  );
}
