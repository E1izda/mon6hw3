const ProductCard = ({ product, onDelete }) => {
  return (
    <div className="card">
      <h3>{product.title}</h3>

      <p>{product.description}</p>

      <h4>{product.price} $</h4>

      <button onClick={() => onDelete(product.id)}>Удалить</button>
    </div>
  );
};

export default ProductCard;