import BidComparison from "./BidComparison";

const BidsPage = () => {
  return (
    <div>
      <h1 className="text-xl font-bold mb-4 text-gray-700">Bids & L1 Comparison</h1>

      <div className="bg-white p-4 rounded shadow">
        <BidComparison />
      </div>
    </div>
  );
};

export default BidsPage;