import { useState } from "react";

const CreateIndent = () => {
  const [item, setItem] = useState("");
  const [quantity, setQuantity] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    const newIndent = {
      id: Date.now(),
      item,
      quantity,
      description,
      status: "Pending",
      createdBy: currentUser.username
    };

    const existing = JSON.parse(localStorage.getItem("indents")) || [];

    localStorage.setItem(
      "indents",
      JSON.stringify([...existing, newIndent])
    );

    alert("Indent Created!");

    setItem("");
    setQuantity("");
    setDescription("");
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4 text-gray-700">Create Indent</h2>

      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          placeholder="Item Name"
          value={item}
          onChange={(e) => setItem(e.target.value)}
          className="border p-2 w-full"
        />

        <input
          type="number"
          placeholder="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          className="border p-2 w-full"
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="border p-2 w-full"
        />

        <button className="bg-green-500 text-white px-4 py-2 rounded">
          Submit
        </button>
      </form>
    </div>
  );
};

export default CreateIndent;