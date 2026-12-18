import React ,{useEffect,useState} from "react";
import API from "../services/api"
import {Link} from "react-router-dom";
import { getProductImage } from "../utils/productImages";


function Products(){
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error,setError] = useState("");
    const [addingId, setAddingId] = useState(null);

    // const accessToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzk2MDIxODY0LCJpYXQiOjE3OTYwMjE1NjQsImp0aSI6ImQ5OGE4YTc5M2VkODQ1MDhhNTc4ZGM2OWE0MWQ5NGU0IiwidXNlcl9pZCI6IjEifQ.5DLvqao3FyvXEi-4d1YWVycxiBMdZPcQzps1ZglupPs";
    
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await API.get("products/");
                setProducts(response.data);
            } catch (err) {
                setError("Unable to load products. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    const handleAddToCart = async (productId) => {
        try {
            setAddingId(productId);

            await API.post("cart/add/", {
                product: productId,
                quantity: 1,
            });
            alert("Product added to cart successfully!");

             } catch (err) {
            if (err.response?.status === 401) {
                alert("Please login to add products to your cart.");
            } else {
                alert("Unable to add product to cart.");
            }
        } finally {
            setAddingId(null);
        }
    };


    if (loading) {
        return <div className="container py-5 text-center">Loading products...</div>;
    }

    if (error) {
        return <div className="container py-5 text-center text-danger">{error}</div>;
    }

    return (
        <div className="container py-5">

            <div className="shop-banner mb-5">
                <div>
                    <span className="banner-tag">WELCOME TO MINISHOP</span>
                    <h1>Find Everything You Love.</h1>
                    <p>Discover quality products at amazing prices.</p>
                    <a href="#products" className="btn btn-light mt-2">
                        Explore Products
                    </a>
                </div>
            </div>

            <div id="products" className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="fw-bold mb-1">Our Products</h2>
                    <p className="text-muted mb-0">
                        Explore our latest collection
                    </p>
                </div>
                <span className="product-count">
                    {products.length} Products
                </span>
            </div>

            <div className="row g-4">
                {products.map((product) => (
                    <div className="col-12 col-sm-6 col-lg-4 col-xl-3" key={product.id}>
                        <div className="product-card h-100">

                            <div className="product-image-wrapper">
                                <img
                                    src={getProductImage(product)}
                                    alt={product.name}
                                    className="product-image"
                                    referrerPolicy="no-referrer"
                                    onError={(e) => {
                                        e.currentTarget.onerror = null;
                                        e.currentTarget.src =
                                            "https://placehold.co/600x450/eef2ff/334155?text=Image+Not+Available";
                                    }}
                                />

                                <span className={`stock-badge ${product.stock > 0 ? "in-stock" : "out-stock"}`}>
                                    {product.stock > 0 ? "In Stock" : "Out of Stock"}
                                </span>
                            </div>

                            <div className="product-card-body">
                                <h5 className="product-name">{product.name}</h5>

                                <p className="product-description">
                                    {product.description}
                                </p>

                                <div className="product-price">
                                    ₹{Number(product.price).toLocaleString("en-IN")}
                                </div>

                                <div className="d-flex gap-2 mt-3">
                                    <Link
                                        to={`/product/${product.id}`}
                                        className="btn btn-outline-primary flex-grow-1"
                                    >
                                        View Details
                                    </Link>

                                    <button
                                        className="btn btn-primary flex-grow-1"
                                        onClick={() => handleAddToCart(product.id)}
                                        disabled={product.stock <= 0 || addingId === product.id}
                                    >
                                        {addingId === product.id ? "Adding..." : "Add to Cart"}
                                    </button>
                                </div>
                            </div>

                        </div>
                    </div>
                ))}
            </div>

            {products.length === 0 && (
                <div className="text-center py-5">
                    <h4>No products available</h4>
                    <p className="text-muted">Please check back later.</p>
                </div>
            )}
        </div>
    );
}

export default Products;






