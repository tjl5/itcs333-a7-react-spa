import { useState } from 'react';

export default function AddItemForm({ onAdd }) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError('Name is required.');
      return;
    }

    setError('');
    setSubmitting(true);
    try {
      await onAdd(trimmed);
      setName('');
    } catch {
      setError('Failed to add the item. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="item-name">Name</label>{' '}
      <input id="item-name" value={name} onChange={(e) => setName(e.target.value)} />{' '}
      <button type="submit" disabled={submitting}>
        Add item
      </button>
      {error && <p role="alert">{error}</p>}
    </form>
  );
}
