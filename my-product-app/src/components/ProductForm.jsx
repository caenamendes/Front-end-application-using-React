import { useState } from "react";

export default function ProductForm({ onAddProduct }) {

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !price || !description.trim()) {
      setError("Please fill in: name, price and description.");
      return;
    }

    const priceNumber = parseFloat(price);
    if (isNaN(priceNumber)) {
      setError("Invalid price.");
      return;
    }

    const imageUrl = image.trim() || "/assets/placeholder.png";

    const newProduct = {
      name: name.trim(),
      price: priceNumber,
      image: imageUrl,
      description: description.trim()
    };

    onAddProduct(newProduct);

    setName("");
    setPrice("");
    setImage("");
    setDescription("");
    setError("");
  };

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      {error && <div className="error">{error}</div>}
      <label>
        Name (mandatory)
        <input value={name} onChange={(e) => setName(e.target.value)} />
      </label>

      <label>
        Price (mandatory)
        <input
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="Ex: 49.90"
        />
      </label>

      <label>
        Image (URL)
        <input
          value={image}
          onChange={(e) => setImage(e.target.value)}
          placeholder="Image URL (optional)"
        />
      </label>

      <label>
        Description (mandatory)
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </label>

      <button type="submit" className="btn-submit">
        Add product
      </button>
    </form>
  );
}