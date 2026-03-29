import { useNavigate } from "react-router-dom";

const Layout = ({ children }) => {
  const user = JSON.parse(localStorage.getItem("currentUser"));
  const navigate = useNavigate();
  const roleLabel = user?.role
    ? `${user.role.charAt(0).toUpperCase()}${user.role.slice(1)} Panel`
    : "PMS";

  const menu = {
    admin: [
        { name: "Dashboard", path: "/admin" },
        { name: "RFQ", path: "/admin/rfq" },
        { name: "Bids", path: "/admin/bids" },
        { name: "PO", path: "/admin/po" }
    ],
    employee: [
      { name: "My Indents", path: "/employee" },
      { name: "Create Indent", path: "/employee/create-indent" }
    ],
    approver: [
      { name: "Approvals", path: "/approver" }
    ],
    vendor: [
      { name: "RFQs", path: "/vendor" }
    ]
  };

  return (
    <div className="flex h-screen bg-gray-100">
      
      {/* Sidebar */}
      <div className="w-64 bg-gray-900 text-white p-5">
        <h2 className="text-2xl font-bold mb-1">PMS</h2>
        <p className="text-sm text-gray-300 mb-6">{roleLabel}</p>

        {menu[user?.role]?.map((item, index) => (
          <p
            key={index}
            onClick={() => navigate(item.path)}
            className="mb-3 cursor-pointer hover:text-blue-400"
          >
            {item.name}
          </p>
        ))}

        <button
          onClick={() => {
            localStorage.removeItem("currentUser");
            navigate("/");
          }}
          className="mt-6 bg-red-500 px-3 py-1 rounded"
        >
          Logout
        </button>
      </div>

      {/* Main */}
      <div className="flex-1 p-6 overflow-auto">
        {children}
      </div>
    </div>
  );
};

export default Layout;
