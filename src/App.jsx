import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import CreateIndent from "./pages/employee/CreateIndent";
import MyIndents from "./pages/employee/MyIndents";
import Approvals from "./pages/approver/Approvals";
import CreateRFQ from "./pages/admin/CreateRFQ";
import RFQList from "./pages/admin/RFQList";
import SubmitBid from "./pages/vendor/SubmitBid";
import VendorDashboard from "./pages/vendor/VendorDashboard";
import BidComparison from "./pages/admin/BidComparison";
import CreatePO from "./pages/admin/CreatePO";
import POList from "./pages/admin/POList";
import Layout from "./components/Layout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import RFQPage from "./pages/admin/RFQPage";
import BidsPage from "./pages/admin/BidsPage";
import POPage from "./pages/admin/POPage";

// Dummy pages (abhi simple banayenge)
// const AdminDashboard = () => (
//   <div className="p-4">
//     <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
//     <CreateRFQ />
//     <RFQList />
//     <BidComparison />
//     <CreatePO />
//     <POList />
//   </div>
// );
// Protected Route
const ProtectedRoute = ({ children, role }) => {
  const user = JSON.parse(localStorage.getItem("currentUser"));

  if (!user) return <Navigate to="/" />;

  if (role && user.role !== role) return <Navigate to="/" />;

  return children;
};


function App() {
  return (
    <Router>
      <Routes>
        {/* Login */}
        <Route path="/" element={<Login />} />

        {/* Employee */}
        <Route
          path="/employee"
          element={
            <ProtectedRoute role="employee">
              <Layout>
                <MyIndents />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/employee/create-indent"
          element={
            <ProtectedRoute role="employee">
              <Layout>
                <CreateIndent />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* Approver */}
        <Route
          path="/approver"
          element={
            <ProtectedRoute role="approver">
              <Layout>
                <Approvals />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* Vendor */}
        <Route
          path="/vendor"
          element={
            <ProtectedRoute role="vendor">
              <Layout>
                <VendorDashboard />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/vendor/bid/:id"
          element={
            <ProtectedRoute role="vendor">
              <Layout>
                <SubmitBid />
              </Layout>
            </ProtectedRoute>
          }
        />

          {/* Layout  */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <Layout>
                <AdminDashboard />
              </Layout>
            </ProtectedRoute>
          }
        />

          <Route
            path="/admin"
            element={
              <ProtectedRoute role="admin">
                <Layout>
                  <AdminDashboard />
                </Layout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/rfq"
            element={
              <ProtectedRoute role="admin">
                <Layout>
                  <RFQPage />
                </Layout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/bids"
            element={
              <ProtectedRoute role="admin">
                <Layout>
                  <BidsPage />
                </Layout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/po"
            element={
              <ProtectedRoute role="admin">
                <Layout>
                  <POPage />
                </Layout>
              </ProtectedRoute>
            }
          />

      </Routes>
    </Router>
  );
}

export default App;
