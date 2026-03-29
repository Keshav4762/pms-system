import CreatePO from "./CreatePO";
import POList from "./POList";

const POPage = () => {
  return (
    <div>
      <h1 className="text-xl font-bold mb-4 text-gray-700">Purchase Orders</h1>

      <div className="bg-white p-4 rounded shadow mb-4">
        <CreatePO />
      </div>

      <div className="bg-white p-4 rounded shadow">
        <POList />
      </div>
    </div>
  );
};

export default POPage;