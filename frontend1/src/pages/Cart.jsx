
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";

import API from "../services/api";
import { getProductImage } from "../utils/productImages";

import {
    setCartItems,
    updateQuantity,
    removeItem
} from "../redux/cartSlice";

function Cart() {

    const cartItems = useSelector((state) => state.cart.items);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [updatingId, setUpdatingId] = useState(null);

    // Fetch cart from Django API
    useEffect(() => {

        const fetchCart = async () => {
            try {
                const response = await API.get("cart/");

                dispatch(setCartItems(response.data));

            } catch (err) {
                setError("Unable to load your cart.");
            } finally {
                setLoading(false);
            }
        };

        fetchCart();

    }, [dispatch]);

    // Update quantity
    const handleQuantity = async (item, newQuantity) => {

        if (newQuantity < 1) return;

        try {
            setUpdatingId(item.id);
            setError("");

            await API.patch(`cart/update/${item.id}/`, {
                quantity: newQuantity
            });

            dispatch(updateQuantity({
                id: item.id,
                quantity: newQuantity
            }));

        } catch (err) {
            setError("Unable to update quantity.");
        } finally {
            setUpdatingId(null);
        }
    };

    // Remove product
    const handleRemove = async (itemId) => {

        try {
            setUpdatingId(itemId);
            setError("");

            await API.delete(`cart/remove/${itemId}/`);

            dispatch(removeItem(itemId));

        } catch (err) {
            setError("Unable to remove product.");
        } finally {
            setUpdatingId(null);
        }
    };

    // Calculate total
    const totalAmount = cartItems.reduce(
        (total, item) =>
            total + Number(item.product_price) * item.quantity,
        0
    );

    if (loading) {
        return <div className="container py-5">Loading your cart...</div>;
    }

    return (
        <div className="container py-5">

            <div className="cart-heading mb-4">
                <h2>Shopping Cart</h2>
                <p className="text-muted">
                    Review your products before checkout.
                </p>
            </div>

            {error && (
                <div className="alert alert-danger">{error}</div>
            )}

            {cartItems.length === 0 ? (

                <div className="empty-cart text-center">
                    <div className="empty-cart-icon">🛒</div>
                    <h3>Your cart is empty</h3>
                    <p className="text-muted">
                        Looks like you haven't added anything yet.
                    </p>

                    <button
                        className="btn btn-primary px-4 mt-2"
                        onClick={() => navigate("/")}
                    >
                        Continue Shopping
                    </button>
                </div>

            ) : (

                <div className="row g-4">

                    <div className="col-lg-8">

                        {cartItems.map((item) => (

                            <div className="cart-product-card mb-3" key={item.id}>

                                <img
                                    src={getProductImage({
                                        name: item.product_name,
                                        image: item.product_image
                                    })}
                                    alt={item.product_name}
                                    className="cart-product-image"
                                    onError={(e) => {
                                        e.currentTarget.onerror = null;
                                        e.currentTarget.src =
                                            "https://placehold.co/300x300?text=Product";
                                    }}
                                />

                                <div className="cart-product-info">
                                    <h5>{item.product_name}</h5>

                                    <p className="cart-item-price">
                                        ₹{Number(item.product_price).toLocaleString("en-IN")}
                                    </p>

                                    <div className="quantity-control">

                                        <button
                                            onClick={() =>
                                                handleQuantity(item, item.quantity - 1)
                                            }
                                            disabled={
                                                item.quantity <= 1 ||
                                                updatingId === item.id
                                            }
                                        >
                                            −
                                        </button>

                                        <span>{item.quantity}</span>

                                        <button
                                            onClick={() =>
                                                handleQuantity(item, item.quantity + 1)
                                            }
                                            disabled={updatingId === item.id}
                                        >
                                            +
                                        </button>

                                    </div>
                                </div>

                                <div className="cart-product-actions">

                                    <strong>
                                        ₹{(
                                            Number(item.product_price) * item.quantity
                                        ).toLocaleString("en-IN")}
                                    </strong>

                                    <button
                                        className="remove-cart-btn"
                                        onClick={() => handleRemove(item.id)}
                                        disabled={updatingId === item.id}
                                    >
                                        Remove
                                    </button>

                                </div>

                            </div>

                        ))}

                        <button
                            className="btn btn-outline-primary mt-2"
                            onClick={() => navigate("/")}
                        >
                            ← Continue Shopping
                        </button>

                    </div>

                    <div className="col-lg-4">

                        <div className="cart-summary">

                            <h4>Order Summary</h4>

                            <div className="summary-row">
                                <span>Items</span>
                                <strong>
                                    {cartItems.reduce(
                                        (total, item) => total + item.quantity,
                                        0
                                    )}
                                </strong>
                            </div>

                            <div className="summary-row">
                                <span>Subtotal</span>
                                <strong>
                                    ₹{totalAmount.toLocaleString("en-IN")}
                                </strong>
                            </div>

                            <div className="summary-row">
                                <span>Delivery</span>
                                <strong className="text-success">FREE</strong>
                            </div>

                            <hr />

                            <div className="summary-total">
                                <span>Grand Total</span>
                                <strong>
                                    ₹{totalAmount.toLocaleString("en-IN")}
                                </strong>
                            </div>

                            <button
                                className="btn btn-primary btn-lg w-100 mt-4"
                                onClick={() => navigate("/checkout")}
                            >
                                Proceed to Checkout →
                            </button>

                        </div>

                    </div>

                </div>
            )}

        </div>
    );
}

export default Cart;
