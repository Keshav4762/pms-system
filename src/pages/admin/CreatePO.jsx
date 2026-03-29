import { useEffect, useState } from "react";

const CreatePO = () => {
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

  const handleCreatePO = () => {
    if (!l1) return alert("No L1 found");

    const pos = JSON.parse(localStorage.getItem("purchaseOrders")) || [];

    const newPO = {
      id: Date.now(),
      rfqId: l1.rfqId,
      vendor: l1.vendor,
      price: l1.price,
      status: "Issued",
      date: new Date().toLocaleDateString()
    };

    localStorage.setItem("purchaseOrders", JSON.stringify([...pos, newPO]));

    alert("PO Generated!");
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4 text-gray-700">Create Purchase Order</h2>

      {l1 ? (
        <div className="mb-4 p-3 bg-green-100 rounded text-gray-600">
          <p><b>L1 Vendor:</b> {l1.vendor}</p>
          <p><b>Price:</b> ₹{l1.price}</p>
        </div>
      ) : (
        <p>No bids available</p>
      )}

      <button
        onClick={handleCreatePO}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Generate PO
      </button>
    </div>
  );
};

export default CreatePO;