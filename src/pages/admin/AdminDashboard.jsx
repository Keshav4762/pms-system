import { useEffect, useState } from "react";
import CreateRFQ from "./CreateRFQ";
import RFQList from "./RFQList";
import BidComparison from "./BidComparison";
import CreatePO from "./CreatePO";
import POList from "./POList";

const AdminDashboard = () => {
  const [rfqs, setRfqs] = useState([]);
  const [bids, setBids] = useState([]);
  const [pos, setPos] = useState([]);

  useEffect(() => {
    setRfqs(JSON.parse(localStorage.getItem("rfqs")) || []);
    setBids(JSON.parse(localStorage.getItem("bids")) || []);
    setPos(JSON.parse(localStorage.getItem("purchaseOrders")) || []);
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4 text-gray-700">Admin Dashboard</h1>

      {/* Cards */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-4 rounded shadow">
          <p className="text-gray-800">Total RFQs</p>
          <h2 className="text-xl font-bold text-gray-500">{rfqs.length}</h2>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <p className="text-gray-800">Total Bids</p>
          <h2 className="text-xl font-bold text-gray-500">{bids.length}</h2>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <p className="text-gray-800">PO Issued</p>
          <h2 className="text-xl font-bold text-gray-500">{pos.length}</h2>
        </div>
      </div>

      {/* <CreateRFQ />
      <RFQList />
      <BidComparison />
      <CreatePO />
      <POList /> */}
    </div>
  );
};

export default AdminDashboard;