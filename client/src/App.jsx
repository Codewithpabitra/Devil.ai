import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import UploadMedia from "./pages/UploadMedia";
import AnalysisResult from "./pages/AnalysisResult";
import AnalysisHistory from "./pages/AnalysisHistory";
import Encrypt from "./pages/Encrypt";
import Decrypt from "./pages/Decrypt";
import Landing from "./pages/Landing";
import Vault from "./pages/Vault";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/upload" element={<UploadMedia />} />
      <Route path="/result/:id" element={<AnalysisResult />} />
      <Route path="/history" element={<AnalysisHistory />} />
      <Route path="/encrypt" element={<Encrypt />} />
      <Route path="/decrypt" element={<Decrypt />} />
      <Route path="/vault" element={<Vault />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
