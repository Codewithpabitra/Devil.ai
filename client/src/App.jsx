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

import {
  DocsHome,
  UserDocs,
  DeveloperDocs,
  Terms,
  Privacy,
} from "./pages/Documentation";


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

      {/* Documentation */}
      <Route path="/docs" element={<DocsHome />} />
      <Route path="/docs/user" element={<UserDocs />} />
      <Route path="/docs/developer" element={<DeveloperDocs />} />

      {/* Legal */}
      <Route path="/terms" element={<Terms />} />
      <Route path="/privacy" element={<Privacy />} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;