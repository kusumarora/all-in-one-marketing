import React, { useEffect, useState } from 'react';
import { read, write } from '../utils/localStorage';

export default function Cart() {
    const [cart, setCart] = useState([]);

    useEffect(() => setCart(read('cart', [])), []);

    const updateQty = (id, delta) => {
        const updated = cart.map(i =>
            i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i
        );
        setCart(updated);
        write('cart', updated);
    };

    const removeItem = id => {
        const updated = cart.filter(i => i.id !== id);
        setCart(updated);
        write('cart', updated);
    };

    const checkout = () => {
        const cartData = read('cart', []);

        if (!cartData.length) {
            alert('Cart empty');
            return;
        }

        // ✅ Generate fully unique order ID
        const order = {
            id: 'ORD-' + Date.now() + '-' + Math.floor(Math.random() * 1000000),
            date: new Date().toISOString(),
            items: cartData,
        };

        const orders = read('orders', []);
        orders.unshift(order); // Add as latest order

        write('orders', orders);
        write('lastOrder', order);
        write('cart', []); // Clear cart
        setCart([]);

        window.location.href = '/order-summary';
    };

    const total = cart.reduce(
        (s, i) => s + Number(i.price) * Number(i.qty),
        0
    ).toFixed(2);

    return (
        <div className="container mt-4">
            <h4>Your Cart</h4>

            {cart.length ? (
                <div className="row mt-3">

                    <div className="col-12 col-md-8">
                        {cart.map(item => (
                            <div key={item.id} className="card mb-2 p-2">
                                <div className="d-flex align-items-center">
                                    <img
                                        src={item.thumbnail}
                                        style={{ width: 80, height: 80, objectFit: 'contain' }}
                                        alt={item.title}
                                    />

                                    <div className="ms-3 flex-grow-1">
                                        <strong>{item.title}</strong>
                                        <div className="small text-muted">₹{item.price}</div>
                                    </div>

                                    <div>
                                        <button
                                            className="btn btn-sm btn-outline-secondary me-1"
                                            onClick={() => updateQty(item.id, -1)}
                                        >
                                            -
                                        </button>

                                        <span className="mx-2">{item.qty}</span>

                                        <button
                                            className="btn btn-sm btn-outline-secondary ms-1"
                                            onClick={() => updateQty(item.id, 1)}
                                        >
                                            +
                                        </button>

                                        <button
                                            className="btn btn-sm btn-danger ms-2"
                                            onClick={() => removeItem(item.id)}
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="col-12 col-md-4">
                        <div className="card p-3">
                            <h6>Summary</h6>

                            <div className="d-flex justify-content-between">
                                <span>Items</span>
                                <strong>{cart.length}</strong>
                            </div>

                            <div className="d-flex justify-content-between">
                                <span>Total</span>
                                <strong>₹{total}</strong>
                            </div>

                            <button className="btn btn-primary w-100 mt-2" onClick={checkout}>
                                Order Now
                            </button>
                        </div>
                    </div>

                </div>
            ) : (
                <p className="mt-3">Your cart is empty.</p>
            )}
        </div>
    );
}
