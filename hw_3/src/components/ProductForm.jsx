import { useState } from "react";

const ProductForm = ({ onAdd }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !description.trim() || !price) return;

    onAdd({
      title: title.trim(),
      description: description.trim(),
      price: Number(price),
    });

    setTitle("");
    setDescription("");
    setPrice("");
  };

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <input
        placeholder="Название"
        value={title}
        onChange={(e) => setTitle(e.target.value)}/>

      <input
        placeholder="Описание"
        value={description}
        onChange={(e) => setDescription(e.target.value)}/>

      <input
        type="number"
        placeholder="Цена"
        value={price}
        onChange={(e) => setPrice(e.target.value)}/>

      <button type="submit">Добавить товар</button>
    </form>
  );
};

export default ProductForm;