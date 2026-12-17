import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import api from "../api/axios";
import {
  Search,
  History,
  FileImage,
  FileVideo,
  Eye,
  ShieldCheck,
  Clock3,
  FileSearch,
} from "lucide-react";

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
    <div className="flex min-h-screen bg-[#f7f9fd]">
      <Navbar />

      <main className="min-w-0 flex-1 px-5 py-8 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">

          {/* Header */}
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between mb-8">
            <div>
              <div className="flex items-center gap-2 text-[#3978dc] mb-2">
                <History size={17} />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Activity
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#102b59]">
                Analysis History
              </h1>

              <p className="mt-1.5 text-sm text-slate-500">
                Review and manage your previously analyzed media.
              </p>
            </div>

            {/* Search */}
            <div className="relative w-full sm:w-72">
              <Search
                size={17}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                placeholder="Search by file name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-[#dce5f2] bg-white py-3 pl-10 pr-4 text-sm text-[#102b59] outline-none transition placeholder:text-slate-400 focus:border-[#6b9bea] focus:ring-3 focus:ring-blue-100"
              />
            </div>
          </div>

          {/* Stats / overview */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-7">
            <div className="flex items-center gap-4 rounded-2xl border border-[#e2eaf7] bg-white p-5 shadow-sm shadow-blue-950/2">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf3ff] text-[#3978dc]">
                <FileSearch size={21} />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">
                  Total analyses
                </p>
                <p className="mt-1 text-2xl font-bold text-[#102b59]">
                  {analyses.length}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-[#e2eaf7] bg-white p-5 shadow-sm shadow-blue-950/2">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf3ff] text-[#3978dc]">
                <Clock3 size={21} />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">
                  Matching results
                </p>
                <p className="mt-1 text-2xl font-bold text-[#102b59]">
                  {filtered.length}
                </p>
              </div>
            </div>
          </div>

          {/* History table */}
          <div className="overflow-hidden rounded-2xl border border-[#e2eaf7] bg-white shadow-sm shadow-blue-950/2">
            <div className="flex items-center justify-between border-b border-[#edf1f7] px-5 py-4 sm:px-6">
              <div>
                <h2 className="text-sm font-bold text-[#102b59]">
                  Recent activity
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  Your media analysis records
                </p>
              </div>

              <span className="rounded-lg bg-[#edf3ff] px-3 py-1.5 text-xs font-semibold text-[#3978dc]">
                {filtered.length} records
              </span>
            </div>

            {loading ? (
              <div className="flex flex-col items-center justify-center py-20">
                <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#dce8fa] border-t-[#3978dc]" />
                <p className="mt-4 text-sm text-slate-500">
                  Loading analysis history...
                </p>
              </div>
            ) : filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center px-5 py-20 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#edf3ff] text-[#3978dc]">
                  <FileSearch size={26} />
                </div>
                <h3 className="mt-4 text-base font-semibold text-[#102b59]">
                  No analyses found
                </h3>
                <p className="mt-1 max-w-xs text-sm text-slate-500">
                  {search
                    ? "Try searching with a different file name."
                    : "Your analyzed media will appear here."}
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-190text-left text-sm">
                  <thead className="bg-[#f8faff] text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    <tr>
                      <th className="px-6 py-4">File name</th>
                      <th className="px-6 py-4">Type</th>
                      <th className="px-6 py-4">Result</th>
                      <th className="px-6 py-4">Confidence</th>
                      <th className="px-6 py-4">Date</th>
                      <th className="px-6 py-4 text-right">Action</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-[#edf1f7]">
                    {filtered.map((a) => (
                      <tr
                        key={a._id}
                        className="transition-colors hover:bg-[#f8faff]"
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf3ff] text-[#3978dc]">
                              {a.fileType === "video" ? (
                                <FileVideo size={17} />
                              ) : (
                                <FileImage size={17} />
                              )}
                            </div>
                            <span className="max-w-55 truncate font-semibold text-[#102b59]">
                              {a.fileName}
                            </span>
                          </div>
                        </td>

                        <td className="px-6 py-4 capitalize text-slate-500">
                          {a.fileType}
                        </td>

                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
                              a.result === "Real"
                                ? "bg-blue-50 text-blue-700"
                                : "bg-red-50 text-red-600"
                            }`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                a.result === "Real"
                                  ? "bg-blue-500"
                                  : "bg-red-500"
                              }`}
                            />
                            {a.result}
                          </span>
                        </td>

                        <td className="px-6 py-4 font-medium tabular-nums text-[#102b59]">
                          {a.confidence}%
                        </td>

                        <td className="px-6 py-4 whitespace-nowrap text-slate-500">
                          {new Date(a.createdAt).toLocaleDateString()}
                        </td>

                        <td className="px-6 py-4 text-right">
                          <button
                            onClick={() => navigate(`/result/${a._id}`)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[#dce5f2] bg-white px-3 py-2 text-xs font-semibold text-[#3978dc] transition-all hover:border-[#b8d0f5] hover:bg-[#edf3ff] cursor-pointer"
                          >
                            <Eye size={14} />
                            View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Footer note */}
          {!loading && filtered.length > 0 && (
            <p className="mt-4 text-center text-xs text-slate-400">
              Showing {filtered.length} of {analyses.length} analysis records
            </p>
          )}
        </div>
      </main>
    </div>
  );
};

export default AnalysisHistory;