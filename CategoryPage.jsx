import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { read, write } from '../utils/localStorage';
import { motion } from 'framer-motion';

const PER_PAGE = 8;  // you can change per page count

export default function CategoryPage() {
    const { category } = useParams();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);

    useEffect(() => {
        setLoading(true);
        setPage(1);

        const key = 'products_' + category;
        const cached = read(key, null);

        // Use cache ONLY if it contains enough products
        if (cached && Array.isArray(cached) && cached.length > 5) {
            setProducts(cached);
            setLoading(false);
            return;
        }

        // Fetch all category products (max 200)
        fetch(
            `https://dummyjson.com/products/category/${encodeURIComponent(category)}?limit=200`
        )
            .then(r => r.ok ? r.json() : Promise.reject())
            .then(d => {
                const arr = d.products || [];
                setProducts(arr);
                write(key, arr);
                setLoading(false);
            })
            .catch(() => {
                // Fallback: fetch all then filter manually
                fetch('https://dummyjson.com/products?limit=200')
                    .then(r => r.json())
                    .then(d => {
                        const arr = (d.products || []).filter(
                            p =>
                                p.category &&
                                p.category.toLowerCase() === category.toLowerCase()
                        );

                        setProducts(arr);
                        write(key, arr);
                        setLoading(false);
                    })
                    .catch(() => setLoading(false));
            });
    }, [category]);

    // Pagination logic
    const totalPages = Math.max(1, Math.ceil(products.length / PER_PAGE));
    const visible = products.slice((page - 1) * PER_PAGE, page * PER_PAGE);

    const Pagination = () => {
        const pages = [];
        for (let i = 1; i <= totalPages; i++) pages.push(i);

        return (
            <div className="pagination my-3 d-flex gap-2 flex-wrap">
                <button
                    className="page-btn btn btn-outline-secondary"
                    onClick={() => setPage(p => Math.max(1, p - 1))}
                    disabled={page === 1}
                >
                    Prev
                </button>

                {pages.map(n => (
                    <button
                        key={n}
                        className={`page-btn btn btn-sm ${n === page ? 'btn-primary' : 'btn-outline-secondary'}`}
                        onClick={() => setPage(n)}
                    >
                        {n}
                    </button>
                ))}

                <button
                    className="page-btn btn btn-outline-secondary"
                    onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                    disabled={page === totalPages}
                >
                    Next
                </button>
            </div>
        );
    };

    if (loading)
        return (
            <div className="container mt-4">
                <p>Loading...</p>
            </div>
        );

    return (
        <div className="container mt-4">

            {/* Category heading */}
            <motion.h4
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.35 }}
                className="text-capitalize"
            >
                {category}
            </motion.h4>

            {/* Products grid */}
            {visible.length ? (
                <div className="row g-3 mt-2">
                    {visible.map(p => (
                        <div key={p.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
                            <ProductCard product={p} />
                        </div>
                    ))}
                </div>
            ) : (
                <p>No products found.</p>
            )}

            {/* Only ONE pagination at the bottom */}
            <Pagination />
        </div>
    );
}