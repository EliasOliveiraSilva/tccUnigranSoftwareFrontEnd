import { Route, Routes } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import PrivateRoute from "./components/PrivateRoute";
import Changes from "./pages/Changes";
import Cameras from "./pages/Cameras";
import CreateOccurrence from "./pages/CreateOccurrence";
import Report from "./pages/Report";
import DailyReportsList from "./pages/DailyReportsList";
import DailyReportDetails from "./pages/DailyReportDetails";
import ReportsList from "./pages/ReportsList";
import ReportEventDetails from "./pages/ReportEventDetails";
import CreateVehicle from "./pages/CreateVehicle";
import ViewerDashboard from "./pages/ViewerDashboard";

export default function App() {
  return (
    <Routes>
      {/*login*/}
      <Route path="/" element={<Login />} />

      {/*Rotas protegidas*/}
      <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
      <Route path="/viewerDashboard" element={<PrivateRoute><ViewerDashboard /></PrivateRoute>} />
      <Route path="/changes" element={<PrivateRoute><Changes /></PrivateRoute>} />
      <Route path="/cameras" element={<PrivateRoute><Cameras /></PrivateRoute>} />
      <Route path="/vehicle" element={<PrivateRoute><CreateVehicle /></PrivateRoute>} />
      <Route path="/daily-reports" element={<PrivateRoute><DailyReportsList /></PrivateRoute>} />
      <Route path="/daily-reports/:id" element={<PrivateRoute><DailyReportDetails /></PrivateRoute>} />
      <Route path="/occurrences" element={<PrivateRoute><CreateOccurrence /></PrivateRoute>} />
      <Route path="/reports" element={<PrivateRoute><Report /></PrivateRoute>} />
      <Route path="/report-events" element={<PrivateRoute><ReportsList/></PrivateRoute>} />
      <Route path="/report-events/:id" element={<PrivateRoute><ReportEventDetails/></PrivateRoute>} />

    </Routes>
  )
}