import React, { useEffect, useState } from 'react';
import { read } from '../utils/localStorage';

function loadScript(src) {
    return new Promise((res, rej) => {
        if (document.querySelector(`script[src="${src}"]`)) return res();

        const script = document.createElement('script');
        script.src = src;
        script.onload = res;
        script.onerror = rej;
        document.body.appendChild(script);
    });
}

export default function OrderSummary() {
    const [order, setOrder] = useState(null);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        setOrder(read('lastOrder', null));
    }, []);

    if (!order) {
        return (
            <div className="container mt-4">
                <h4>No recent order</h4>
            </div>
        );
    }

    // ✅ FIX: Convert price & qty to Number + force 2 decimals
    const total = order.items
        .reduce((sum, item) => sum + Number(item.price) * Number(item.qty), 0)
        .toFixed(2);

    const download = async () => {
        setSaving(true);

        try {
            await loadScript('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js');
            await loadScript('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js');

            const node = document.getElementById('invoice-root');
            const canvas = await window.html2canvas(node, { scale: 2 });

            const img = canvas.toDataURL('image/png');
            const { jsPDF } = window.jspdf;
            const pdf = new jsPDF('p', 'pt', 'a4');

            const width = pdf.internal.pageSize.getWidth();
            const height = (canvas.height * width) / canvas.width;

            pdf.addImage(img, 'PNG', 0, 0, width, height);
            pdf.save(`invoice-${order.id}.pdf`);
        } catch (err) {
            alert('PDF failed');
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="container mt-4">
            <div id="invoice-root" className="card p-4 invoice-card">
                <h4>Order Summary</h4>

                <p>
                    <strong>Order ID:</strong> {order.id}
                </p>

                <p>
                    <strong>Date:</strong> {new Date(order.date).toLocaleString()}
                </p>

                <ul className="list-group mb-3">
                    {order.items.map(item => {
                        const lineTotal = (Number(item.price) * Number(item.qty)).toFixed(2);
                        return (
                            <li
                                key={item.id}
                                className="list-group-item d-flex justify-content-between"
                            >
                                {item.title} (x{item.qty})
                                <strong>₹{lineTotal}</strong>
                            </li>
                        );
                    })}
                </ul>

                <div className="d-flex justify-content-between mb-3">
                    <strong>Total</strong>
                    <strong>₹{total}</strong>
                </div>

                <div className="d-flex gap-2">
                    <button
                        className="btn btn-primary"
                        onClick={download}
                        disabled={saving}
                    >
                        {saving ? 'Preparing...' : 'Download Invoice (PDF)'}
                    </button>

                    <a className="btn btn-outline-secondary" href="/">
                        Back to Home
                    </a>
                </div>
            </div>
        </div>
    );
}
