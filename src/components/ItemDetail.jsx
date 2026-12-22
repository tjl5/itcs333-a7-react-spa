export default function ItemDetail({ item, onBack }) {
  // Items created through the form only have a name, so price may be missing.
  const price = item.price == null ? 'not set' : `$${item.price.toFixed(2)}`;

  return (
    <div>
      <h2>{item.name}</h2>
      <p>{`Price: ${price}`}</p>
      <button type="button" onClick={onBack}>
        Back to list
      </button>
    </div>
  );
}
