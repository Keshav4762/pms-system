import { useEffect, useState } from "react";

const VendorDashboard = () => {
  const [rfqs, setRfqs] = useState([]);
  const [submittedBidIds, setSubmittedBidIds] = useState([]);

  useEffect(() => {
    const loadData = () => {
      const data = JSON.parse(localStorage.getItem("rfqs")) || [];
      const bids = JSON.parse(localStorage.getItem("bids")) || [];
      const currentUser = JSON.parse(localStorage.getItem("currentUser"));

      const vendorBidIds = bids
        .filter((bid) => bid.vendor === currentUser?.username)
        .map((bid) => bid.rfqId);

      setRfqs(data);
      setSubmittedBidIds(vendorBidIds);
    };

    loadData();

    window.addEventListener("focus", loadData);

    return () => window.removeEventListener("focus", loadData);
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4 text-gray-700">Available RFQs</h2>

      <table className="w-full bg-white rounded shadow overflow-hidden">
        <thead>
          <tr className="bg-gray-800 text-white">
            <th className="p-2">Item</th>
            <th className="p-2">Qty</th>
            <th className="p-2">Action</th>
          </tr>
        </thead>

        <tbody>
          {rfqs.map((r) => (
            <tr key={r.id} className="text-center border-t text-gray-800">
              <td>{r.item}</td>
              <td>{r.quantity}</td>
              <td>
                {submittedBidIds.includes(r.id) ? (
                  <span className="font-medium text-green-600">
                    Bid Submitted
                  </span>
                ) : (
                  <a
                    href={`/vendor/bid/${r.id}`}
                    className="text-blue-500 underline"
                  >
                    Submit Bid
                  </a>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default VendorDashboard;
