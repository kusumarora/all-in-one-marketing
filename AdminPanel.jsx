import React, { useState, useEffect } from 'react';
import { read, write } from '../src/utils/localStorage';

export default function AdminPanel() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    title: '',
    description: '',
    price: '',
    category: '',
    thumbnail: ''
  });

  useEffect(() => {
    setProducts(read('products', []));
  }, []);

  const save = () => {
    if (!form.title) return alert('Provide title');

    const list = [
      ...products,
      {
        ...form,
        id: Date.now(),
        price: Number(form.price)
      }
    ];

    setProducts(list);
    write('products', list);
    alert('Saved');

    setForm({
      title: '',
      description: '',
      price: '',
      category: '',
      thumbnail: ''
    });
  };

  const removeOne = (id) => {
    const updated = products.filter((p) => p.id !== id);
    setProducts(updated);
    write('products', updated);
  };

  return (
    <div className="container mt-4">
      <h4>Admin Panel (LocalStorage)</h4>

      {/* Form Section */}
      <div className="card p-3 mb-3">
        <input
          className="form-control mb-2"
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <input
          className="form-control mb-2"
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        <input
          className="form-control mb-2"
          placeholder="Price"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />

        <input
          className="form-control mb-2"
          placeholder="Category"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        />

        <input
          className="form-control mb-2"
          placeholder="Thumbnail URL"
          value={form.thumbnail}
          onChange={(e) => setForm({ ...form, thumbnail: e.target.value })}
        />

        <button className="btn btn-success" onClick={save}>
          Add Product
        </button>
      </div>

      {/* Product List */}
      <div>
        {products.length ? (
          products.map((p) => (
            <div className="card mb-2 p-2" key={p.id}>
              <div className="d-flex justify-content-between">
                <div>
                  <strong>{p.title}</strong>
                  <div className="small">
                    {p.category} - ₹{p.price}
                  </div>
                </div>

                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => removeOne(p.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          <p>No products (empty). Use the form above to add.</p>
        )}
      </div>
    </div>
  );
}
