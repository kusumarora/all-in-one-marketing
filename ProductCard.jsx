import React from 'react';
import { motion } from 'framer-motion';
import { read, write } from '../utils/localStorage';

export default function ProductCard({ product }) {
    const addToCart = () => {
        const cart = read('cart', []);
        const existing = cart.find(p => p.id === product.id);

        if (existing) {
            const updated = cart.map(p =>
                p.id === product.id ? { ...p, qty: p.qty + 1 } : p
            );
            write('cart', updated);
        } else {
            write('cart', [...cart, { ...product, qty: 1 }]);
        }

        alert('Added to cart');
    };

    return (
        <motion.div
            whileHover={{ scale: 1.03 }}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="card product-card h-100"
        >
            <img
                src={
                    product.thumbnail?.startsWith('http')
                        ? product.thumbnail
                        : '/placeholder.svg'
                }
                alt={product.title}
                onError={e => (e.target.src = '/placeholder.svg')}
                style={{ width: '100%', height: 200, objectFit: 'cover' }}
            />

            <div className="card-body d-flex flex-column">
                <h6 className="card-title">{product.title}</h6>

                <p className="card-text small flex-grow-1">
                    {product.description?.slice(0, 80)}...
                </p>

                <div className="d-flex justify-content-between align-items-center mt-2">
                    <strong>₹{product.price}</strong>

                    <button className="btn btn-sm btn-primary" onClick={addToCart}>
                        Add to cart
                    </button>
                </div>
            </div>
        </motion.div>
    );
}
