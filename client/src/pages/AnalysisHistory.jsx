import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import api from "../api/axios";

const AnalysisHistory = () => {
  const [analyses, setAnalyses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAnalyses = async () => {
      try {
        const res = await api.get("/analysis");
        setAnalyses(res.data);
      } catch (err) {
        setAnalyses([]);
      } finally {
        setLoading(false);
      }
    };
    fetchAnalyses();
  }, []);

  const filtered = analyses.filter((a) =>
    a.fileName.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="flex min-h-screen bg-slate-950">
      <Navbar />
      <div className="flex-1 p-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-white">Analysis History</h1>
          <input
            type="text"
            placeholder="Search by file name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-slate-900 border border-slate-800 text-white text-sm px-3 py-2 rounded outline-none w-64"
          />
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          {loading ? (
            <p className="text-slate-500 text-sm">Loading...</p>
          ) : filtered.length === 0 ? (
            <p className="text-slate-500 text-sm">No analyses found.</p>
          ) : (
            <table className="w-full text-sm text-left text-slate-300">
              <thead className="text-slate-500 border-b border-slate-800">
                <tr>
                  <th className="pb-2">File Name</th>
                  <th className="pb-2">Type</th>
                  <th className="pb-2">Result</th>
                  <th className="pb-2">Confidence</th>
                  <th className="pb-2">Date</th>
                  <th className="pb-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((a) => (
                  <tr key={a._id} className="border-b border-slate-800/50">
                    <td className="py-3">{a.fileName}</td>
                    <td className="py-3 capitalize">{a.fileType}</td>
                    <td
                      className={
                        a.result === "Real" ? "text-green-400" : "text-red-400"
                      }
                    >
                      {a.result}
                    </td>
                    <td className="py-3">{a.confidence}%</td>
                    <td className="py-3">
                      {new Date(a.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-3">
                      <button
                        onClick={() => navigate(`/result/${a._id}`)}
                        className="text-purple-400 hover:underline"
                      >
                        View
                      </button>
                    </td>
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

export default AnalysisHistory;
