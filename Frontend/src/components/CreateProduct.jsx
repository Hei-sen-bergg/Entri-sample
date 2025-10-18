import axios from "axios";
import React, { useState } from "react";
const baseUrl = import.meta.env.VITE_BASE_URL;

const initialState = {
  name: "",
  price: "",
  category: "",
};

export default function CreateProduct({ onProductCreated }) {
  const [form, setForm] = useState(initialState);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
    const { data } = await axios.post(
      `${baseUrl}/products`,
      {
        name: form.name,
        price: Number(form.price),
        category: form.category,
      },
      {
        withCredentials: true,
      }
    );
      setForm(initialState);
      if (onProductCreated) onProductCreated(data.product);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 border p-4 rounded mb-6 max-w-md mx-auto bg-white shadow">
      <h2 className="text-lg font-bold mb-2">Create New Product</h2>
      <div>
        <label className="block mb-1 font-medium">Name</label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          className="w-full border px-2 py-1 rounded"
          required
        />
      </div>
      <div>
        <label className="block mb-1 font-medium">Price</label>
        <input
          type="number"
          name="price"
          value={form.price}
          onChange={handleChange}
          className="w-full border px-2 py-1 rounded"
          min="0"
          required
        />
      </div>
      <div>
        <label className="block mb-1 font-medium">Category</label>
        <input
          type="text"
          name="category"
          value={form.category}
          onChange={handleChange}
          className="w-full border px-2 py-1 rounded"
          required
        />
      </div>
      {error && <div className="text-red-600">{error}</div>}
      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
        disabled={loading}
      >
        {loading ? "Creating..." : "Create Product"}
      </button>
    </form>
  );
}
