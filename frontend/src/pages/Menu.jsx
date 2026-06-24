import { useEffect, useState } from "react";
import api from "../services/api";

function Menu() {

  const [items, setItems] = useState([]);

  useEffect(() => {
    fetchMenu();
  }, []);

  const fetchMenu = async () => {

    try {

      const res = await api.get("/menu");

      setItems(res.data);

    } catch (error) {

      console.log(error);

    }

  };

  return (

    <div style={{ padding: "20px" }}>

      <h1>Menu Management</h1>

      <div className="flex justify-between items-center mb-6">

  <h1 className="text-3xl font-bold text-white">
    Menu Management
  </h1>

  <button className="bg-green-600 px-4 py-2 rounded-lg text-white hover:bg-green-700">
    Add Item
  </button>

</div>

<div className="bg-slate-900 min-h-screen text-white p-8"></div>

        <table className="w-full bg-slate-800 rounded-xl overflow-hidden"></table>

      <table border="1" cellPadding="10">

        <thead>
          <tr>
            <th>ID</th>
            <th>Item Name</th>
            <th>Category</th>
            <th>Price</th>
          </tr>
        </thead>

        <tbody>

          {items.map((item) => (

            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.item_name}</td>
              <td>{item.category}</td>
              <td>₹{item.price}</td>
            </tr>

          ))}

        </tbody>

      </table>
      <td>
  <span className="bg-yellow-500 px-3 py-1 rounded-full">
    Preparing
  </span>
</td>

<td>
  <span className="bg-green-600 px-3 py-1 rounded-full">
    Delivered
  </span>
</td>

<td>
  <span className="bg-red-600 px-3 py-1 rounded-full">
    Pending
  </span>
</td>

<button
  onClick={() => {
    localStorage.removeItem("token");
    window.location.href = "/";
  }}
  className="bg-red-600 p-3 rounded-lg text-white mt-8"
>
  Logout
</button>

    </div>

  );

}

export default Menu;