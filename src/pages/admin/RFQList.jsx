import { useEffect, useState } from "react";

const RFQList = () => {
  const [rfqs, setRfqs] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("rfqs")) || [];
    setRfqs(data);
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4 text-gray-700">RFQ List</h2>

      <table className="w-full border bg-white rounded shadow overflow-hidden">
        <thead>
          <tr className="bg-gray-800 text-white">
            <th className="p-2">Item</th>
            <th className="p-2">Qty</th>
            <th className="p-2">Status</th>
          </tr>
        </thead>

        <tbody>
          {rfqs.map((r) => (
            <tr key={r.id} className="text-center border-t text-gray-700">
              <td>{r.item}</td>
              <td>{r.quantity}</td>
              <td>{r.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default RFQList;