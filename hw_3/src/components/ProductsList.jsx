import ProductCard from "./ProductCard";

const ProductsList = ({ products, onDelete }) => {
  return (
    <div className="products">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default ProductsList;