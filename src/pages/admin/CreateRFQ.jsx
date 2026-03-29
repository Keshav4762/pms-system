import { useEffect, useState } from "react";

const CreateRFQ = () => {
  const [indents, setIndents] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("indents")) || [];
    const approved = data.filter((i) => i.status === "Approved");
    setIndents(approved);
  }, []);

  const handleCreateRFQ = () => {
    if (!selected) return alert("Select an indent");

    const rfqs = JSON.parse(localStorage.getItem("rfqs")) || [];

    const newRFQ = {
      id: Date.now(),
      indentId: selected.id,
      item: selected.item,
      quantity: selected.quantity,
      vendors: ["vendor1"], // hardcoded for now
      status: "Open"
    };

    localStorage.setItem("rfqs", JSON.stringify([...rfqs, newRFQ]));

    alert("RFQ Created!");
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4 text-gray-700">Create RFQ</h2>

      <select
        onChange={(e) =>
          setSelected(indents.find((i) => i.id == e.target.value))
        }
        className="border p-2 w-full mb-3"
      >
        <option value="">Select Approved Indent</option>
        {indents.map((i) => (
          <option key={i.id} value={i.id}>
            {i.item} (Qty: {i.quantity})
          </option>
        ))}
      </select>

      <button
        onClick={handleCreateRFQ}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Create RFQ
      </button>
    </div>
  );
};

export default CreateRFQ;