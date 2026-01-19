import React from 'react';
import { read } from '../utils/localStorage';

export default function Invoice() {
    const order = read('lastOrder', null);

    if (!order) {
        return (
            <div className="container mt-4">
                <h4>No invoice</h4>
            </div>
        );
    }

    const total = order.items.reduce((sum, item) => sum + item.price * item.qty, 0);

    return (
        <div className="container mt-4">
            <div className="card p-4">

                <h4>Invoice</h4>

                <p>
                    <strong>Order ID:</strong> {order.id}
                </p>

                <p>
                    <strong>Date:</strong> {new Date(order.date).toLocaleString()}
                </p>

                <ul className="list-group mb-3">
                    {order.items.map(item => (
                        <li
                            key={item.id}
                            className="list-group-item d-flex justify-content-between"
                        >
                            {item.title} (x{item.qty})
                            <strong>₹{item.price * item.qty}</strong>
                        </li>
                    ))}
                </ul>

                <div className="d-flex justify-content-between">
                    <strong>Total</strong>
                    <strong>₹{total}</strong>
                </div>

            </div>
        </div>
    );
}
