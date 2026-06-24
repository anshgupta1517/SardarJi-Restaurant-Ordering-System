import { useEffect, useState } from "react";
import api from "../services/api";

function Orders() {

  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {

    try {

      const res = await api.get("/orders");

      setOrders(res.data);

    } catch (error) {

      console.log(error);

    }

  };

  return (

    <div style={{ padding: "20px" }}>

      <h1>Orders</h1>

      <table border="1" cellPadding="10">

        <thead>

          <tr>
            <th>ID</th>
            <th>Customer</th>
            <th>Total Amount</th>
            <th>Status</th>
          </tr>

        </thead>

        <tbody>

          {orders.map((order) => (

            <tr key={order.id}>

              <td>{order.id}</td>
              <td>{order.customer_name}</td>
              <td>₹{order.total_amount}</td>
              <td>{order.order_status}</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

}

export default Orders;