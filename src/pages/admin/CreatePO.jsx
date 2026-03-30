import { useEffect, useState } from "react";

const CreatePO = () => {
  const [poGroups, setPoGroups] = useState([]);

  useEffect(() => {
    const loadPoGroups = () => {
      const bids = JSON.parse(localStorage.getItem("bids")) || [];
      const rfqs = JSON.parse(localStorage.getItem("rfqs")) || [];
      const purchaseOrders =
        JSON.parse(localStorage.getItem("purchaseOrders")) || [];

      const groupedPurchaseOrders = rfqs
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
            l1,
            poGenerated: purchaseOrders.some((po) => po.rfqId === rfq.id)
          };
        })
        .filter(Boolean);

      setPoGroups(groupedPurchaseOrders);
    };

    loadPoGroups();
    window.addEventListener("focus", loadPoGroups);

    return () => window.removeEventListener("focus", loadPoGroups);
  }, []);

  const handleCreatePO = (group) => {
    if (group.poGenerated) {
      return;
    }

    const purchaseOrders =
      JSON.parse(localStorage.getItem("purchaseOrders")) || [];

    const newPO = {
      id: Date.now(),
      rfqId: group.rfqId,
      item: group.item,
      quantity: group.quantity,
      vendor: group.l1.vendor,
      price: group.l1.price,
      status: "Issued",
      date: new Date().toLocaleDateString()
    };

    localStorage.setItem(
      "purchaseOrders",
      JSON.stringify([...purchaseOrders, newPO])
    );

    setPoGroups((currentGroups) =>
      currentGroups.map((currentGroup) =>
        currentGroup.rfqId === group.rfqId
          ? { ...currentGroup, poGenerated: true }
          : currentGroup
      )
    );

    alert("PO Generated!");
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4 text-gray-700">
        Create Purchase Order
      </h2>

      {poGroups.length === 0 ? (
        <p className="text-gray-600">No item-wise bids available for PO creation.</p>
      ) : (
        <div className="space-y-6">
          {poGroups.map((group) => (
            <section
              key={group.rfqId}
              className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
            >
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-gray-800">
                  {group.item}
                </h3>
                <p className="text-sm text-gray-600">Quantity: {group.quantity}</p>
              </div>

              <div className="rounded bg-green-100 p-4 text-gray-700">
                <p>
                  <b>L1 Vendor:</b> {group.l1.vendor}
                </p>
                <p>
                  <b>Price:</b> Rs. {group.l1.price}
                </p>
              </div>

              <button
                onClick={() => handleCreatePO(group)}
                disabled={group.poGenerated}
                className={`mt-4 rounded px-4 py-2 text-white ${
                  group.poGenerated
                    ? "cursor-not-allowed bg-gray-500"
                    : "bg-blue-500"
                }`}
              >
                {group.poGenerated ? "PO Generated" : "Generate PO"}
              </button>
            </section>
          ))}
        </div>
      )}
    </div>
  );
};

export default CreatePO;
