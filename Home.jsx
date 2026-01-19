import React, { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';
import { motion } from 'framer-motion';
import { read, write } from '../utils/localStorage';

const PER_PAGE = 16;

const categories = [
    'beauty',
    'electronics',
    'fragrances',
    'home-decoration',
    'groceries',
    'furniture'
];

export default function Home() {
    const [products, setProducts] = useState([]);
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const cached = read('products_featured', null);

        // Use cache ONLY if it contains many products
        if (cached && cached.length > 20) {
            setProducts(cached);
            setLoading(false);
            return;
        }

        fetch('https://dummyjson.com/products?limit=200')
            .then(r => r.json())
            .then(d => {
                setProducts(d.products || []);
                write('products_featured', d.products || []);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    const totalPages = Math.ceil(products.length / PER_PAGE);
    const visible = products.slice((page - 1) * PER_PAGE, page * PER_PAGE);

    const Pagination = () => {
        const pages = [...Array(totalPages)].map((_, i) => i + 1);

        return (
            <div className="pagination my-3 d-flex gap-2 flex-wrap">
                <button
                    className="btn btn-outline-secondary"
                    disabled={page === 1}
                    onClick={() => setPage(page - 1)}
                >
                    Prev
                </button>

                {pages.map(n => (
                    <button
                        key={n}
                        className={`btn btn-sm ${n === page ? 'btn-primary' : 'btn-outline-secondary'}`}
                        onClick={() => setPage(n)}
                    >
                        {n}
                    </button>
                ))}

                <button
                    className="btn btn-outline-secondary"
                    disabled={page === totalPages}
                    onClick={() => setPage(page + 1)}
                >
                    Next
                </button>
            </div>
        );
    };

    if (loading) return <div className="container mt-4"><p>Loading...</p></div>;

    return (
        <div className="container mt-4">
            <motion.h4 initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                All Products
            </motion.h4>

            {/* ❌ Upper pagination removed */}

            <div className="row g-3 mt-2">
                {visible.map(p => (
                    <div key={p.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
                        <ProductCard product={p} />
                    </div>
                ))}
            </div>

            {/* ✅ Only bottom pagination */}
            <Pagination />
        </div>
    );
}
