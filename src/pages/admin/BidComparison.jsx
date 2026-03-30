import { useEffect, useState } from "react";

const BidComparison = () => {
  const [comparisonGroups, setComparisonGroups] = useState([]);

  useEffect(() => {
    const bids = JSON.parse(localStorage.getItem("bids")) || [];
    const rfqs = JSON.parse(localStorage.getItem("rfqs")) || [];

    const groupedComparisons = rfqs
      .map((rfq) => {
        const itemBids = bids.filter((bid) => bid.rfqId === rfq.id);

        if (itemBids.length === 0) {
          return null;
        }

        const l1 = itemBids.reduce((lowestBid, currentBid) =>
          currentBid.price < lowestBid.price ? currentBid : lowestBid
        );

        return {
          rfqId: rfq.id,
          item: rfq.item,
          quantity: rfq.quantity,
          bids: itemBids,
          l1
        };
      })
      .filter(Boolean);

    setComparisonGroups(groupedComparisons);
  }, []);

  if (comparisonGroups.length === 0) {
    return (
      <div className="p-4">
        <h2 className="text-xl font-bold mb-4 text-gray-700">Bid Comparison</h2>
        <p className="text-gray-600">No bids available for comparison yet.</p>
      </div>
    );
  }

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4 text-gray-700">Bid Comparison</h2>

      <div className="space-y-6">
        {comparisonGroups.map((group) => (
          <section
            key={group.rfqId}
            className="rounded-lg border border-gray-200 bg-white shadow-sm"
          >
            <div className="border-b border-gray-200 bg-gray-50 px-4 py-3">
              <h3 className="text-lg font-semibold text-gray-800">
                {group.item}
              </h3>
              <p className="text-sm text-gray-600">Quantity: {group.quantity}</p>
            </div>

            <table className="w-full overflow-hidden">
              <thead className="bg-gray-800 text-white">
                <tr>
                  <th className="p-2">Vendor</th>
                  <th className="p-2">Price</th>
                  <th className="p-2">Delivery</th>
                </tr>
              </thead>

              <tbody>
                {group.bids.map((bid) => (
                  <tr key={bid.id} className="border-t text-center text-gray-700">
                    <td className="p-2">{bid.vendor}</td>
                    <td className="p-2">Rs. {bid.price}</td>
                    <td className="p-2">{bid.delivery}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="m-4 rounded bg-green-100 p-4">
              <h4 className="font-bold text-green-700">
                L1 Vendor: {group.l1.vendor}
              </h4>
              <p className="text-gray-700">Price: Rs. {group.l1.price}</p>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

export default BidComparison;
