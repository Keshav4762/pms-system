import { useEffect, useState } from "react";

const POList = () => {
  const [pos, setPos] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("purchaseOrders")) || [];
    setPos(data);
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4 text-gray-700">Purchase Orders</h2>

      <table className="w-full border bg-white rounded shadow overflow-hidden">
        <thead>
          <tr className="bg-gray-800 text-white">
            <th className="p-2">Vendor</th>
            <th className="p-2">Price</th>
            <th className="p-2">Date</th>
            <th className="p-2">Status</th>
          </tr>
        </thead>

        <tbody>
          {pos.map((p) => (
            <tr key={p.id} className="text-center border-t text-gray-500">
              <td>{p.vendor}</td>
              <td>₹{p.price}</td>
              <td>{p.date}</td>
              <td>{p.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default POList;