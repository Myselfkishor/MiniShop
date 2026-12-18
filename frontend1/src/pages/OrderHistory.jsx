import React, {useEffect,useState} from "react";
import API from "../services/api";

function OrderHistory(){
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            try{
                const response = await API.get("cart/orders/");
                setOrders(response.data);
            } catch(error) {
                console.log("order history error:",error.response?.data);
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    },[]);

    if (loading) return <h3>Loading ordersss...</h3>

    return(
        <div className="container mt-4">
            <h2>My Orders</h2>

            {orders.length === 0 ? (
                <p>No orders found.</p>
            ) : (
                orders.map((order) => (
                    <div className="card p-3 mb-3" key={order.id}>
                        <h5>Order #{order.id}</h5>
                        <p>Status: {order.status}</p>
                        <p>Total: ${Number(order.total_amount).toLocaleString("en-IN")}</p>
                        <p>Date: {new Date(order.created_at).toLocaleString()}</p>

                        <h6>Products:</h6>

                        {order.items.map((item) => (
                            <p key={item.id}>
                                {item.product_name} - ${item.price} * {item.quantity}
                            </p>
                        ))}
                    </div>
                ))
            )}
        </div>
    )
}

export default OrderHistory;