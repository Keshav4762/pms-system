import { useEffect, useState } from "react";

const Approvals = () => {
  const [indents, setIndents] = useState([]);

  const loadData = () => {
    const data = JSON.parse(localStorage.getItem("indents")) || [];
    setIndents(data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAction = (id, status) => {
    let data = JSON.parse(localStorage.getItem("indents")) || [];

    data = data.map((item) =>
      item.id === id ? { ...item, status } : item
    );

    localStorage.setItem("indents", JSON.stringify(data));

    // Audit log
    const logs = JSON.parse(localStorage.getItem("auditLogs")) || [];
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    logs.push({
      user: currentUser.username,
      action: `${status} Indent ID ${id}`,
      time: new Date().toLocaleString()
    });

    localStorage.setItem("auditLogs", JSON.stringify(logs));

    loadData();
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Approval Panel</h2>

      <table className="w-full bg-white rounded shadow overflow-hidden">
        <thead>
          <tr className="bg-gray-800 text-white">
            <th className="p-2">Item</th>
            <th className="p-2">Qty</th>
            <th className="p-2">User</th>
            <th className="p-2">Status</th>
            <th className="p-2">Action</th>
          </tr>
        </thead>

        <tbody>
          {indents.map((i) => (
            <tr key={i.id} className="text-center border-t text-gray-800">
              <td>{i.item}</td>
              <td>{i.quantity}</td>
              <td>{i.createdBy}</td>
              <td>{i.status}</td>

              <td>
                {i.status === "Pending" ? (
                  <>
                    <button
                      onClick={() => handleAction(i.id, "Approved")}
                      className="bg-green-500 text-white px-2 py-1 mr-2 rounded"
                    >
                      Approve
                    </button>

                    <button
                      onClick={() => handleAction(i.id, "Rejected")}
                      className="bg-red-500 text-white px-2 py-1 rounded"
                    >
                      Reject
                    </button>
                  </>
                ) : (
                  "Done"
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Approvals;