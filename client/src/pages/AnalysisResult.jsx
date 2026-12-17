import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  FileImage,
  FileText,
  Fingerprint,
  CalendarDays,
  ShieldCheck,
  ScanSearch,
  Activity,
  Clock3,
} from "lucide-react";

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
      <div className="flex min-h-screen bg-[#f7f9fd]">
        <Navbar />

        <main className="min-w-0 flex-1 px-5 py-10 sm:px-8 lg:px-10">
          <div className="mx-auto flex min-h-[70vh] max-w-5xl flex-col items-center justify-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#e2eaf7] bg-white shadow-sm">
              <div className="h-6 w-6 animate-spin rounded-full border-2 border-[#dce5f2] border-t-[#3978dc]" />
            </div>

            <h2 className="text-lg font-semibold text-[#102b59]">
              Loading analysis
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Retrieving your analysis results...
            </p>
          </div>
        </main>
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="flex min-h-screen bg-[#f7f9fd]">
        <Navbar />

        <main className="min-w-0 flex-1 px-5 py-10 sm:px-8 lg:px-10">
          <div className="mx-auto flex min-h-[70vh] max-w-5xl flex-col items-center justify-center text-center">
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-red-100 bg-red-50">
              <AlertTriangle className="h-8 w-8 text-red-500" />
            </div>

            <h1 className="text-2xl font-bold text-[#102b59]">
              Analysis not found
            </h1>

            <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
              We couldn't find this analysis. It may have been deleted or the
              link may be invalid.
            </p>

            <button
              onClick={() => navigate("/history")}
              className="mt-6 flex cursor-pointer items-center gap-2 rounded-xl bg-linear-to-b from-[#4f8cff] to-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-500/20 transition hover:shadow-md"
            >
              <ArrowLeft size={16} />
              Back to History
            </button>
          </div>
        </main>
      </div>
    );
  }

  const isFake = analysis.result !== "Real";

  return (
    <div className="flex min-h-screen bg-[#f7f9fd]">
      <Navbar />

      <main className="min-w-0 flex-1 px-5 py-8 sm:px-8 sm:py-10 lg:px-10">
        <div className="mx-auto max-w-5xl">

          {/* Header */}
          <div className="mb-8">
            <button
              onClick={() => navigate(-1)}
              className="mb-6 inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-[#3978dc]"
            >
              <ArrowLeft size={16} />
              Back
            </button>

            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <div className="mb-3 flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#edf3ff] text-[#3978dc]">
                    <ScanSearch size={17} />
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#3978dc]">
                    Analysis Report
                  </span>
                </div>

                <h1 className="text-2xl font-bold tracking-tight text-[#102b59] sm:text-3xl">
                  Analysis Result
                </h1>

                <p className="mt-2 max-w-xl break-all text-sm text-slate-500">
                  Results and AI-generated insights for{" "}
                  <span className="font-medium text-[#102b59]">
                    {analysis.fileName}
                  </span>
                </p>
              </div>

              <button
                onClick={() => navigate("/upload")}
                className="flex w-fit cursor-pointer items-center gap-2 rounded-xl bg-linear-to-b from-[#4f8cff] to-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-500/20 transition hover:shadow-md"
              >
                Analyze Another File
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

          {/* Prediction overview */}
          <section className="mb-6 grid gap-5 lg:grid-cols-[1.5fr_1fr]">

            {/* Prediction card */}
            <div className="overflow-hidden rounded-2xl border border-[#e2eaf7] bg-white shadow-sm shadow-blue-950/2">
              <div className="border-b border-[#edf1f8] px-5 py-4 sm:px-7">
                <div className="flex items-center gap-2">
                  <Activity size={17} className="text-[#3978dc]" />
                  <h2 className="text-sm font-semibold text-[#102b59]">
                    Detection Summary
                  </h2>
                </div>
              </div>

              <div className="p-5 sm:p-7">
                <p className="mb-4 text-xs font-medium uppercase tracking-wider text-slate-400">
                  Prediction
                </p>

                <div
                  className={`flex flex-col gap-4 rounded-xl border p-5 sm:flex-row sm:items-center sm:justify-between ${
                    isFake
                      ? "border-red-100 bg-red-50/70"
                      : "border-blue-100 bg-[#edf5ff]"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                        isFake
                          ? "bg-red-100 text-red-600"
                          : "bg-blue-100 text-blue-600"
                      }`}
                    >
                      {isFake ? (
                        <AlertTriangle size={24} />
                      ) : (
                        <CheckCircle2 size={24} />
                      )}
                    </div>

                    <div>
                      <p className="text-xs font-medium text-slate-500">
                        Detection Status
                      </p>
                      <h3
                        className={`mt-1 text-2xl font-bold ${
                          isFake ? "text-red-600" : "text-[#2563b8]"
                        }`}
                      >
                        {analysis.result}
                      </h3>
                    </div>
                  </div>

                  <span
                    className={`w-fit rounded-full px-3 py-1.5 text-xs font-semibold ${
                      isFake
                        ? "bg-red-100 text-red-600"
                        : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {isFake ? "Potentially Manipulated" : "Authentic Media"}
                  </span>
                </div>

                <div className="mt-7">
                  <div className="mb-3 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-[#102b59]">
                        Confidence Score
                      </p>
                      <p className="mt-0.5 text-xs text-slate-400">
                        Model prediction confidence
                      </p>
                    </div>

                    <span className="text-2xl font-bold tabular-nums text-[#102b59]">
                      {analysis.confidence}%
                    </span>
                  </div>

                  <div className="h-2.5 overflow-hidden rounded-full bg-[#edf1f8]">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${
                        isFake ? "bg-red-500" : "bg-[#3978dc]"
                      }`}
                      style={{
                        width: `${Math.min(
                          100,
                          Math.max(0, Number(analysis.confidence) || 0)
                        )}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* File overview */}
            <div className="rounded-2xl border border-[#e2eaf7] bg-white p-5 shadow-sm shadow-blue-950/2 sm:p-7">
              <div className="mb-5 flex items-center gap-2">
                <FileText size={17} className="text-[#3978dc]" />
                <h2 className="text-sm font-semibold text-[#102b59]">
                  File Overview
                </h2>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-[#eaf0fa] bg-[#fbfcff] p-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#edf3ff] text-[#3978dc]">
                  <FileImage size={21} />
                </div>

                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[#102b59]">
                    {analysis.fileName}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    {analysis.fileType}
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs text-slate-500">Analysis ID</span>
                  <span className="max-w-[60%] truncate text-xs font-medium text-[#102b59]">
                    {analysis._id || id}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs text-slate-500">File Type</span>
                  <span className="text-xs font-medium text-[#102b59]">
                    {analysis.fileType}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs text-slate-500">Status</span>
                  <span className="flex items-center gap-1.5 text-xs font-medium text-blue-600">
                    <CheckCircle2 size={13} />
                    Completed
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* AI Explanation */}
          {analysis.heatmap && (
            <section className="mb-6 overflow-hidden rounded-2xl border border-[#e2eaf7] bg-white shadow-sm shadow-blue-950/2">
              <div className="flex flex-col justify-between gap-3 border-b border-[#edf1f8] px-5 py-5 sm:flex-row sm:items-center sm:px-7">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#edf3ff] text-[#3978dc]">
                    <ScanSearch size={20} />
                  </div>

                  <div>
                    <h2 className="font-semibold text-[#102b59]">
                      AI Explanation
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-400">
                      Explainable AI · Attention Heatmap
                    </p>
                  </div>
                </div>

                <span className="w-fit rounded-full border border-[#dce8fb] bg-[#f5f8ff] px-3 py-1.5 text-xs font-medium text-[#3978dc]">
                  XAI Visualization
                </span>
              </div>

              <div className="p-5 sm:p-7">
                <p className="mb-5 max-w-2xl text-sm leading-6 text-slate-500">
                  The highlighted regions show where the AI model focused
                  while generating its prediction. This visualization helps
                  interpret the model's attention.
                </p>

                <div className="flex justify-center rounded-xl border border-[#eaf0fa] bg-[#f8faff] p-3 sm:p-6">
                  <img
                    src={`data:image/png;base64,${analysis.heatmap}`}
                    alt="AI attention heatmap"
                    className="h-auto max-h-137.5 w-full max-w-2xl rounded-lg object-contain"
                  />
                </div>

                <div className="mt-4 flex items-start gap-2 text-xs leading-5 text-slate-400">
                  <ShieldCheck size={15} className="mt-0.5 shrink-0 text-[#3978dc]" />
                  <p>
                    Heatmap visualizations provide model-attention insights.
                    They should not be treated as definitive proof of
                    manipulation.
                  </p>
                </div>
              </div>
            </section>
          )}

          {/* Technical Details */}
          <section className="overflow-hidden rounded-2xl border border-[#e2eaf7] bg-white shadow-sm shadow-blue-950/2">
            <div className="border-b border-[#edf1f8] px-5 py-5 sm:px-7">
              <div className="flex items-center gap-2">
                <Fingerprint size={18} className="text-[#3978dc]" />
                <h2 className="font-semibold text-[#102b59]">
                  Technical Details
                </h2>
              </div>

              <p className="mt-1 text-xs text-slate-400">
                Metadata and file integrity information
              </p>
            </div>

            <div className="divide-y divide-[#edf1f8] px-5 sm:px-7">
              <div className="flex flex-col gap-2 py-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <FileText size={15} />
                  File Name
                </div>

                <span className="break-all text-sm font-medium text-[#102b59] sm:max-w-[65%] sm:text-right">
                  {analysis.fileName}
                </span>
              </div>

              <div className="flex flex-col gap-2 py-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <FileImage size={15} />
                  File Type
                </div>

                <span className="text-sm font-medium text-[#102b59]">
                  {analysis.fileType}
                </span>
              </div>

              <div className="flex flex-col gap-2 py-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <CalendarDays size={15} />
                  Analyzed On
                </div>

                <span className="text-sm font-medium text-[#102b59]">
                  {new Date(analysis.createdAt).toLocaleString()}
                </span>
              </div>
            </div>
          </section>

          {/* Footer note */}
          <div className="mt-6 flex flex-col gap-3 rounded-xl border border-[#dce8fb] bg-[#f0f5ff] p-4 sm:flex-row sm:items-center">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#3978dc] shadow-sm">
              <ShieldCheck size={19} />
            </div>

            <div>
              <p className="text-sm font-semibold text-[#102b59]">
                Analysis completed
              </p>
              <p className="mt-0.5 text-xs leading-5 text-slate-500">
                Keep your analysis report for future reference. AI predictions
                are estimates and should be reviewed alongside other evidence.
              </p>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default AnalysisResult;