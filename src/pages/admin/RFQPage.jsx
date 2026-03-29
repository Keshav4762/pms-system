import CreateRFQ from "./CreateRFQ";
import RFQList from "./RFQList";

const RFQPage = () => {
  return (
    <div>
      <h1 className="text-xl font-bold mb-4 text-gray-700">RFQ Management</h1>

      <div className="bg-white p-4 rounded shadow mb-4">
        <CreateRFQ />
      </div>

      <div className="bg-white p-4 rounded shadow">
        <RFQList />
      </div>
    </div>
  );
};

export default RFQPage;