import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import { useDispatch } from "react-redux";
import { clearCart } from "../redux/cartSlice";

function Checkout() {
    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [placingOrder, setPlacingOrder] = useState(false);
    const [error, setError] = useState("");

    const navigate = useNavigate();

    const dispatch = useDispatch();

    useEffect(() => {
        const fetchCart = async () => {
            try {
                const response = await API.get("cart/");
                setCartItems(response.data);
            } catch (err) {
                setError("Unable to load your cart.");
            } finally {
                setLoading(false);
            }
        };

        fetchCart();
    }, []);

    const totalAmount = cartItems.reduce(
        (total, item) =>
            total + Number(item.product_price) * item.quantity,
        0
    );

    const placeOrder = async () => {
        try {
            setPlacingOrder(true);
            setError("");

            const response = await API.post("cart/checkout/");
            dispatch(clearCart());

            alert(`Order #${response.data.id} placed successfully!`);

            navigate("/orders");
        } catch (err) {
            setError(
                err.response?.data?.error ||
                "Unable to place order. Please try again."
            );
        } finally {
            setPlacingOrder(false);
        }
    };

    if (loading) return <div className="container py-5">Loading checkout...</div>;

    return (
        <div className="container py-5">
            <h2 className="fw-bold mb-4">Checkout</h2>

            {error && (
                <div className="alert alert-danger">{error}</div>
            )}

            {cartItems.length === 0 ? (
                <div className="card p-5 text-center shadow-sm">
                    <h4>Your cart is empty</h4>
                    <button
                        className="btn btn-primary mt-3"
                        onClick={() => navigate("/")}
                    >
                        Continue Shopping
                    </button>
                </div>
            ) : (
                <div className="row g-4">
                    <div className="col-lg-8">
                        <div className="card shadow-sm border-0 p-4">
                            <h4 className="mb-3">Order Items</h4>

                            {cartItems.map((item) => (
                                <div
                                    key={item.id}
                                    className="d-flex justify-content-between
                                    align-items-center border-bottom py-3"
                                >
                                    <div>
                                        <h6 className="fw-bold mb-1">
                                            {item.product_name}
                                        </h6>
                                        <small className="text-muted">
                                            ₹{Number(item.product_price).toLocaleString("en-IN")}
                                            {" "}× {item.quantity}
                                        </small>
                                    </div>

                                    <strong>
                                        ₹{(
                                            Number(item.product_price) *
                                            item.quantity
                                        ).toLocaleString("en-IN")}
                                    </strong>
                                </div>
                            ))}
                        </div>
                    </div>


            <div className="col-lg-4">
                        <div className="card shadow-sm border-0 p-4">
                            <h4 className="mb-4">Order Summary</h4>

                            <div className="d-flex justify-content-between mb-3">
                                <span>Subtotal</span>
                                <strong>
                                    ₹{totalAmount.toLocaleString("en-IN")}
                                </strong>
                            </div>

                            <div className="d-flex justify-content-between mb-3">
                                <span>Delivery</span>
                                <strong className="text-success">Free</strong>
                            </div>

                            <hr />

                            <div className="d-flex justify-content-between mb-4">
                                <h5>Total</h5>
                                <h5 className="text-primary">
                                    ₹{totalAmount.toLocaleString("en-IN")}
                                </h5>
                            </div>

                            <button
                                className="btn btn-primary btn-lg w-100"
                                onClick={placeOrder}
                                disabled={placingOrder || cartItems.length === 0}
                            >
                                {placingOrder
                                    ? "Placing Order..."
                                    : "Place Order"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );

}
export default Checkout;