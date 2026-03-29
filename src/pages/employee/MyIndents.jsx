import { useEffect, useState } from "react";

const MyIndents = () => {
  const [indents, setIndents] = useState([]);

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    const all = JSON.parse(localStorage.getItem("indents")) || [];

    const myData = all.filter(
      (i) => i.createdBy === currentUser.username
    );

    setIndents(myData);
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4 text-gray-700">My Indents</h2>

      <table className="w-full border bg-white rounded shadow overflow-hidden">
        <thead>
          <tr className="bg-gray-800 text-white">
            <th className="p-2">Item</th>
            <th className="p-2">Qty</th>
            <th className="p-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {indents.map((i) => (
            <tr key={i.id} className="text-center border-t text-gray-900">
              <td>{i.item}</td>
              <td>{i.quantity}</td>
              <td>{i.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MyIndents;