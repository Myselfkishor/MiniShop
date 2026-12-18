import React, {useState,useEffect} from "react";
import API from "../services/api";
import {useParams, useNavigate} from "react-router-dom";
import { getProductImage } from "../utils/productImages";

function ProductDetails(){
    const{id} = useParams();
    const navigate =useNavigate();

    const [product,setProduct] =useState(null);
    const [loading,setLoading] = useState(true);
    const [quantity,setQuantity] = useState(1);
    const [adding, setAdding] = useState(false);

    useEffect(()=>{
        const fetchproduct = async () => {
            try {
                const response = await API.get(`products/${id}/`);
                setProduct(response.data)
            }catch(error){
                console.log("product error:", error);
            }finally {
                setLoading(false);
            }
        };

        fetchproduct(); 
    },[id]);


    const addToCart = async () =>{
        try{
            setAdding(true);

            await API.post("cart/add/", {
                product: product.id,
                quantity:quantity,
            });

            alert("product added to cart!");

        } catch(error) {
            if(error.response?.status === 401){
                alert("please login to add products");
            }else{
                alert("unable to add product");
            }

        } finally {
            setAdding(false);
        }
    };

    if (loading) return <div className='container py-5'> Loading product.....</div>;
    
    if(!product){
        return (
            <div className="container py-5 text-center">
                <h3>Product not found</h3>
                <button className="btn btn-primary mt-3" 
                  onClick={() => navigate("/")}>
                    Back to Shop
                  </button>
            </div>
        );
    }

    return(
        <div className="container py-5">
            <button
                className="btn btn-outline-secondary mb-4"
                onClick={() => navigate("/")}
            >
                ← Back to Shop
            </button>

            <div className="row g-5 align-items-center">
                <div className="col-lg-6">
                    <div className="details-image-card">
                        <img
                            src={getProductImage(product)}
                            alt={product.name}
                            onError={(e) => {
                                e.currentTarget.onerror = null;
                                e.currentTarget.src =
                                    "https://placehold.co/800x600/eef2ff/334155?text=Image+Not+Available";
                            }}
                        />
                    </div>
                </div>

                <div className="col-lg-6">
                    <span className="text-primary fw-bold">MINISHOP COLLECTION</span>

                    <h1 className="details-title mt-3">{product.name}</h1>

                    <p className="text-muted mt-3">
                        {product.description}
                    </p>

                    <h2 className="details-price mt-4">
                        ₹{Number(product.price).toLocaleString("en-IN")}
                    </h2>

                    <p className={product.stock > 0 ? "text-success fw-bold" : "text-danger fw-bold"}>
                        {product.stock > 0
                            ? `${product.stock} items available`
                            : "Currently out of stock"}
                    </p>

                    <div className="d-flex align-items-center gap-3 mt-4">
                        <label className="fw-bold">Quantity:</label>

                        <input
                            type="number"
                            min="1"
                            max={product.stock}
                            value={quantity}
                            onChange={(e) => {
                                const value = Number(e.target.value);
                                setQuantity(
                                    Math.max(1, Math.min(product.stock || 1, value || 1))
                                );
                            }}
                            className="form-control"
                            style={{ width: "85px" }}
                            disabled={product.stock <= 0}
                        />
                    </div>

                    <button
                        className="btn btn-primary btn-lg mt-4 px-5"
                        onClick={addToCart}
                        disabled={adding || product.stock <= 0}
                    >
                        {adding ? "Adding..." : "Add to Cart"}
                    </button>

                    <div className="details-features mt-5">
                        <p>✓ Quality products</p>
                        <p>✓ Secure shopping experience</p>
                        <p>✓ Easy order tracking</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ProductDetails;
