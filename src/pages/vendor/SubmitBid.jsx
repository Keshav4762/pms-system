import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const SubmitBid = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [price, setPrice] = useState("");
  const [delivery, setDelivery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    const newBid = {
      id: Date.now(),
      rfqId: Number(id),
      vendor: currentUser.username,
      price: Number(price),
      delivery
    };

    const bids = JSON.parse(localStorage.getItem("bids")) || [];

    localStorage.setItem("bids", JSON.stringify([...bids, newBid]));

    alert("Bid Submitted!");
    navigate("/vendor");
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4 text-gray-700">Submit Bid</h2>

      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="border p-2 w-full"
        />

        <input
          type="text"
          placeholder="Delivery Time"
          value={delivery}
          onChange={(e) => setDelivery(e.target.value)}
          className="border p-2 w-full"
        />

        <button className="bg-green-500 text-white px-4 py-2 rounded">
          Submit
        </button>
      </form>
    </div>
  );
};

export default SubmitBid;