import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../api/axios";

const AnalysisResult = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { id } = useParams();

  const [analysis, setAnalysis] = useState(location.state?.analysis || null);
  const [loading, setLoading] = useState(!analysis);

  useEffect(() => {
    if (!analysis) {
      const fetchAnalysis = async () => {
        try {
          const res = await api.get(`/analysis/${id}`);
          setAnalysis(res.data);
        } catch (err) {
          setAnalysis(null);
        } finally {
          setLoading(false);
        }
      };
      fetchAnalysis();
    }
  }, [id, analysis]);

  if (loading) {
    return (
      <div className="flex min-h-screen bg-slate-950">
        <Navbar />
        <div className="flex-1 p-8 text-slate-400">Loading result...</div>
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="flex min-h-screen bg-slate-950">
        <Navbar />
        <div className="flex-1 p-8 text-red-400">Analysis not found.</div>
      </div>
    );
  }

  const isFake = analysis.result !== "Real";

  return (
    <div className="flex min-h-screen bg-slate-950">
      <Navbar />
      <div className="flex-1 p-8 max-w-2xl">
        <h1 className="text-2xl font-bold text-white mb-1">Analysis Result</h1>
        <p className="text-slate-400 mb-6">File: {analysis.fileName}</p>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 mb-4">
          <p className="text-slate-400 text-sm mb-1">Prediction</p>
          <p
            className={`text-2xl font-bold ${
              isFake ? "text-red-400" : "text-green-400"
            }`}
          >
            {analysis.result}
          </p>

          <p className="text-slate-400 text-sm mt-4 mb-1">Confidence Score</p>
          <p className="text-white text-xl font-semibold">
            {analysis.confidence}%
          </p>
        </div>

        {analysis.heatmap && (
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 mb-4">
            <h2 className="text-white font-semibold mb-2">
              AI Explanation (XAI)
            </h2>
            <p className="text-slate-400 text-xs mb-3">
              Highlighted regions show what the model focused on for this
              prediction.
            </p>
            <img
              src={`data:image/png;base64,${analysis.heatmap}`}
              alt="Attention heatmap"
              className="rounded-lg border border-slate-800 w-full max-w-sm"
            />
          </div>
        )}

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <h2 className="text-white font-semibold mb-3">Details</h2>
          <div className="text-sm text-slate-300 space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-500">File Type</span>
              <span>{analysis.fileType}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Analyzed On</span>
              <span>{new Date(analysis.createdAt).toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">SHA-256 Hash</span>
              <span className="truncate max-w-50" title={analysis.fileHash}>
                {analysis.fileHash}
              </span>
            </div>
          </div>
        </div>

        <button
          onClick={() => navigate("/upload")}
          className="mt-6 bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded text-sm"
        >
          Analyze Another File
        </button>
      </div>
    </div>
  );
};

export default AnalysisResult;
