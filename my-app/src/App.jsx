import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/sidebar/sidebar";
import LeadPipeline from "./pages/leadPipeline/LeadPipeline";
import AddLeadButton from "./pages/leadPipeline/AddLeadButton";
import LeadDetail from "./pages/leadPipeline/LeadDetail";
import Tasks from "./pages/tasks/Tasks";
import GpsTracker from "./pages/gpsTracker/GpsTracker";
import Attendance from "./pages/attendance/Attendance";
import TravelClaims from "./pages/travelClaims/TravelClaims";
import Customers from "./pages/customers/Customers";
import Quotations from "./pages/quotations/Quotations";
import Payments from "./pages/payments/Payments";
import Reports from "./pages/reports/Reports";
import Settings from "./pages/settings/Settings";

function App() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <BrowserRouter>
      <div className="flex min-h-screen bg-gray-50">
        <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
        <main
          className={`flex-1 p-6 transition-[margin] duration-200 ease-in-out ${
            collapsed ? "ml-20" : "ml-[180px]"
          }`}
        >
          <Routes>
            <Route path="/" element={<Navigate replace to="/leads" />} />
            <Route path="/leads" element={<LeadPipeline />} />
            <Route path="/add-lead-form" element={<AddLeadButton />} />
            <Route path="/lead-detail" element={<LeadDetail />} />
            <Route path="/tasks" element={<Tasks />} />
            <Route path="/gps-tracker" element={<GpsTracker />} />
            <Route path="/attendance" element={<Attendance />} />
            <Route path="/travel-claims" element={<TravelClaims />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/quotations" element={<Quotations />} />
            <Route path="/payments" element={<Payments />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<Navigate replace to="/leads" />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;

