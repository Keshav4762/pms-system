import { useEffect, useState } from "react";

const BidComparison = () => {
  const [bids, setBids] = useState([]);
  const [l1, setL1] = useState(null);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("bids")) || [];

    setBids(data);

    if (data.length > 0) {
      const lowest = data.reduce((min, curr) =>
        curr.price < min.price ? curr : min
      );

      setL1(lowest);
    }
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4 text-gray-700">Bid Comparison</h2>

      <table className="w-full border rounded-lg overflow-hidden">
        <thead className="bg-gray-800 text-white">
          <tr >
            <th className="p-2">Vendor</th>
            <th className="p-2">Price</th>
            <th className="p-2">Delivery</th>
          </tr>
        </thead>

        <tbody>
          {bids.map((b) => (
            <tr key={b.id} className="text-center border-t">
              <td>{b.vendor}</td>
              <td>₹{b.price}</td>
              <td>{b.delivery}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {l1 && (
        <div className="bg-green-100 p-4 rounded">
          <h3 className="font-bold text-green-700">
            🏆 L1 Vendor: {l1.vendor}
          </h3>
          <p>Price: ₹{l1.price}</p>
        </div>
      )}
    </div>
  );
};

export default BidComparison;