import React from "react";

const UserDashboard = () => {
  // user from localStorage
  const user = JSON.parse(localStorage.getItem("users"));

  // dummy orders (replace later with real data)
  const orders = [
    {
      id: "ORD001",
      date: "2024-01-10",
      status: "pending",
      items: [
        {
          title: "Product One",
          category: "Shoes",
          price: 1200,
          quantity: 1,
          image: "https://via.placeholder.com/100",
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      
      {/* Header */}
      <h1 className="text-2xl font-bold text-center mb-6">
        User Dashboard
      </h1>

      {/* User Info */}
      <div className="bg-white border rounded p-4 mb-6 text-center">
        <p><b>Name:</b> {user?.name}</p>
        <p><b>Email:</b> {user?.email}</p>
        <p><b>Role:</b> {user?.role}</p>
      </div>

      {/* Orders */}
      <h2 className="text-xl font-bold mb-4">My Orders</h2>

      {orders.map((order, index) => (
        <div key={index} className="bg-white border rounded p-4 mb-4">
          
          <div className="mb-2">
            <p><b>Order ID:</b> {order.id}</p>
            <p><b>Date:</b> {order.date}</p>
            <p>
              <b>Status:</b>{" "}
              <span
                className={
                  order.status === "pending"
                    ? "text-red-500"
                    : "text-green-500"
                }
              >
                {order.status}
              </span>
            </p>
          </div>

          {order.items.map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-4 border-t pt-3 mt-3"
            >
              <img
                src={item.image}
                alt=""
                className="w-20 h-20 object-contain border rounded"
              />

              <div>
                <p className="font-semibold">{item.title}</p>
                <p className="text-sm text-gray-500">{item.category}</p>
                <p className="text-sm">Qty: {item.quantity}</p>
                <p className="font-bold">₹ {item.price}</p>
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default UserDashboard;
