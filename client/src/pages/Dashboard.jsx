import { useEffect, useState, useContext } from "react";
import Navbar from "../components/Navbar";
import { AuthContext } from "../context/AuthContext";
import api from "../api/axios";

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [analyses, setAnalyses] = useState([]);

  useEffect(() => {
    const fetchAnalyses = async () => {
      try {
        const res = await api.get("/analysis");
        setAnalyses(res.data);
      } catch (err) {
        setAnalyses([]);
      }
    };
    fetchAnalyses();
  }, []);

  const total = analyses.length;
  const threats = analyses.filter(
    (a) => a.result !== "Real"
  ).length;

  return (
    <div className="flex min-h-screen bg-slate-950">
      <Navbar />
      <div className="flex-1 p-8">
        <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        <p className="text-slate-400 mb-6">Welcome back, {user?.name}!</p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
            <p className="text-slate-400 text-sm">Total Analyses</p>
            <p className="text-white text-2xl font-bold">{total}</p>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
            <p className="text-slate-400 text-sm">Threats Detected</p>
            <p className="text-red-400 text-2xl font-bold">{threats}</p>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
            <p className="text-slate-400 text-sm">Files Secured</p>
            <p className="text-white text-2xl font-bold">-</p>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
            <p className="text-slate-400 text-sm">Reports Generated</p>
            <p className="text-white text-2xl font-bold">-</p>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <h2 className="text-white font-semibold mb-4">Recent Analyses</h2>
          {analyses.length === 0 ? (
            <p className="text-slate-500 text-sm">No analyses yet. Upload a file to get started.</p>
          ) : (
            <table className="w-full text-sm text-left text-slate-300">
              <thead className="text-slate-500 border-b border-slate-800">
                <tr>
                  <th className="pb-2">File</th>
                  <th className="pb-2">Type</th>
                  <th className="pb-2">Result</th>
                  <th className="pb-2">Confidence</th>
                </tr>
              </thead>
              <tbody>
                {analyses.slice(0, 5).map((a) => (
                  <tr key={a._id} className="border-b border-slate-800/50">
                    <td className="py-2">{a.fileName}</td>
                    <td className="py-2">{a.fileType}</td>
                    <td className={a.result === "Real" ? "text-green-400" : "text-red-400"}>
                      {a.result}
                    </td>
                    <td className="py-2">{a.confidence}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;