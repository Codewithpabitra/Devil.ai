import { useEffect, useState, useContext, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  ScanSearch,
  AlertTriangle,
  Lock,
  Unlock,
  ArrowUpRight,
  ArrowRight,
  ShieldCheck,
  Activity,
  FileImage,
  FileVideo,
  FileText,
  TrendingUp,
  Clock3,
  BarChart3,
  PieChart as PieIcon,
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend,
} from "recharts";

import Navbar from "../components/Navbar";
import { AuthContext } from "../context/AuthContext";
import api from "../api/axios";

const BLUE = "#3978dc";
const RED = "#ef6464";
const INDIGO = "#818cf8";
const SKY = "#38bdf8";

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [analyses, setAnalyses] = useState([]);
  const [vaultFiles, setVaultFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [vaultLoading, setVaultLoading] = useState(true);

  const [period, setPeriod] = useState("7d");
  const [activityType, setActivityType] = useState("area");

  // Fetch analysis history
  useEffect(() => {
    const fetchAnalyses = async () => {
      try {
        const res = await api.get("/analysis");
        setAnalyses(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        setAnalyses([]);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalyses();
  }, []);

  // Fetch encrypted files
  useEffect(() => {
    const fetchVault = async () => {
      try {
        const res = await api.get("/vault");

        const files = Array.isArray(res.data)
          ? res.data
          : res.data?.files || [];

        setVaultFiles(files);
      } catch (err) {
        setVaultFiles([]);
      } finally {
        setVaultLoading(false);
      }
    };

    fetchVault();
  }, []);

  // Overview statistics
  const total = analyses.length;

  const threats = analyses.filter(
    (a) => a.result !== "Real"
  ).length;

  const realFiles = analyses.filter(
    (a) => a.result === "Real"
  ).length;

  const encryptedFiles = vaultFiles.length;

  // Decryption history is not currently available in the backend.
  const decryptedFiles = null;

  const averageConfidence =
    total > 0
      ? (
          analyses.reduce(
            (sum, a) => sum + (Number(a.confidence) || 0),
            0
          ) / total
        ).toFixed(1)
      : "0.0";

  // Filter activity by selected period
  const filteredAnalyses = useMemo(() => {
    if (period === "all") return analyses;

    const days = period === "7d" ? 7 : 30;
    const cutoff = new Date();

    cutoff.setDate(cutoff.getDate() - days);
    cutoff.setHours(0, 0, 0, 0);

    return analyses.filter((a) => {
      const date = new Date(a.createdAt);

      return !isNaN(date.getTime()) && date >= cutoff;
    });
  }, [analyses, period]);

  // Activity chart data
  const activityData = useMemo(() => {
    const now = new Date();
    const buckets = [];

    if (period === "all") {
      for (let i = 5; i >= 0; i--) {
        const date = new Date(
          now.getFullYear(),
          now.getMonth() - i,
          1
        );

        buckets.push({
          label: date.toLocaleDateString("en-US", {
            month: "short",
            year: "2-digit",
          }),
          start: date,
          end: new Date(
            date.getFullYear(),
            date.getMonth() + 1,
            1
          ),
          analyses: 0,
          threats: 0,
        });
      }
    } else {
      const days = period === "7d" ? 7 : 30;

      for (let i = days - 1; i >= 0; i--) {
        const date = new Date(now);
        date.setDate(date.getDate() - i);
        date.setHours(0, 0, 0, 0);

        const nextDate = new Date(date);
        nextDate.setDate(nextDate.getDate() + 1);

        buckets.push({
          label:
            period === "7d"
              ? date.toLocaleDateString("en-US", {
                  weekday: "short",
                })
              : date.toLocaleDateString("en-US", {
                  day: "numeric",
                  month: "short",
                }),
          start: date,
          end: nextDate,
          analyses: 0,
          threats: 0,
        });
      }
    }

    filteredAnalyses.forEach((analysis) => {
      const date = new Date(analysis.createdAt);

      const bucket = buckets.find(
        (b) => date >= b.start && date < b.end
      );

      if (bucket) {
        bucket.analyses++;

        if (analysis.result !== "Real") {
          bucket.threats++;
        }
      }
    });

    return buckets.map(({ label, analyses, threats }) => ({
      label,
      analyses,
      threats,
    }));
  }, [filteredAnalyses, period]);

  // Detection distribution
  const detectionData = [
    { name: "Real", value: realFiles, color: BLUE },
    { name: "Fake / Threat", value: threats, color: RED },
  ];

  // File type distribution
  const fileTypeData = useMemo(() => {
    const groups = {
      Images: 0,
      Videos: 0,
      Other: 0,
    };

    analyses.forEach((a) => {
      const type = String(a.fileType || "").toLowerCase();

      if (
        type.includes("image") ||
        ["png", "jpg", "jpeg", "webp"].includes(type)
      ) {
        groups.Images++;
      } else if (
        type.includes("video") ||
        ["mp4", "mov", "avi", "webm"].includes(type)
      ) {
        groups.Videos++;
      } else {
        groups.Other++;
      }
    });

    return [
      { name: "Images", files: groups.Images },
      { name: "Videos", files: groups.Videos },
      { name: "Other", files: groups.Other },
    ];
  }, [analyses]);

  const chartTotal = realFiles + threats;

  const realPercentage =
    chartTotal > 0 ? (realFiles / chartTotal) * 100 : 0;

  // Recent analyses
  const recentAnalyses = useMemo(
    () =>
      [...analyses]
        .sort(
          (a, b) =>
            new Date(b.createdAt) - new Date(a.createdAt)
        )
        .slice(0, 5),
    [analyses]
  );

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const getFileIcon = (type) => {
    const value = String(type || "").toLowerCase();

    if (value.includes("video") || value === "mp4") {
      return FileVideo;
    }

    if (value.includes("image") || value === "png") {
      return FileImage;
    }

    return FileText;
  };

  const stats = [
    {
      title: "Total Analyses",
      value: total,
      description: "Files analyzed",
      icon: ScanSearch,
      color: "text-[#3978dc]",
      bg: "bg-[#edf3ff]",
    },
    {
      title: "Threats Detected",
      value: threats,
      description: "Potentially manipulated",
      icon: AlertTriangle,
      color: "text-red-500",
      bg: "bg-red-50",
    },
    {
      title: "Encrypted Files",
      value: encryptedFiles,
      description: "Stored in your vault",
      icon: Lock,
      color: "text-[#3978dc]",
      bg: "bg-[#edf3ff]",
    },
    {
      title: "Decrypted Files",
      value: decryptedFiles ?? "—",
      description: "History not available",
      icon: Unlock,
      color: "text-indigo-500",
      bg: "bg-indigo-50",
    },
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;

    return (
      <div className="rounded-xl border border-[#e2eaf7] bg-white px-4 py-3 shadow-xl shadow-blue-950/10">
        <p className="mb-2 text-xs font-semibold text-[#102b59]">
          {label}
        </p>

        {payload.map((item) => (
          <div
            key={item.dataKey}
            className="flex items-center justify-between gap-5 py-1"
          >
            <span className="flex items-center gap-2 text-xs text-slate-500">
              <span
                className="h-2 w-2 rounded-full"
                style={{ background: item.color }}
              />
              {item.name}
            </span>

            <span className="text-xs font-bold text-[#102b59]">
              {item.value}
            </span>
          </div>
        ))}
      </div>
    );
  };

  const EmptyChart = ({ message }) => (
    <div className="flex h-full min-h-55 flex-col items-center justify-center text-center">
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#edf3ff] text-[#3978dc]">
        <BarChart3 size={22} />
      </div>
      <p className="text-sm font-medium text-[#102b59]">
        No data available
      </p>
      <p className="mt-1 text-xs text-slate-400">{message}</p>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#f7f9fd]">
      <Navbar />

      <main className="min-w-0 flex-1 px-5 py-8 sm:px-8 sm:py-10 lg:px-10">
        <div className="mx-auto max-w-7xl">

          {/* Header */}
          <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#3978dc]" />
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#3978dc]">
                  Overview
                </span>
              </div>

              <h1 className="text-2xl font-bold tracking-tight text-[#102b59] sm:text-3xl">
                Dashboard
              </h1>

              <p className="mt-2 text-sm text-slate-500">
                Welcome back,{" "}
                <span className="font-semibold text-[#102b59]">
                  {user?.name || "there"}
                </span>
                . Here's what's happening with your account.
              </p>
            </div>

            <button
              onClick={() => navigate("/upload")}
              className="flex w-fit cursor-pointer items-center gap-2 rounded-xl bg-linear-to-b from-[#4f8cff] to-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-500/20 transition-all hover:shadow-md"
            >
              <ScanSearch size={17} />
              New Analysis
              <ArrowUpRight size={15} />
            </button>
          </div>

          {/* Statistics */}
          <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;

              const isLoading =
                stat.title === "Encrypted Files"
                  ? vaultLoading
                  : loading;

              return (
                <div
                  key={stat.title}
                  className="group rounded-2xl border border-[#e2eaf7] bg-white p-5 shadow-sm shadow-blue-950/2 transition-all hover:-translate-y-1 hover:shadow-md hover:shadow-blue-950/5"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.bg} ${stat.color}`}
                    >
                      <Icon size={21} />
                    </div>

                    <ArrowUpRight
                      size={17}
                      className="text-slate-300 transition group-hover:text-[#3978dc]"
                    />
                  </div>

                  <p className="text-sm font-medium text-slate-500">
                    {stat.title}
                  </p>

                  <h2 className="mt-1 text-3xl font-bold tracking-tight text-[#102b59]">
                    {isLoading ? (
                      <span className="inline-block h-8 w-12 animate-pulse rounded bg-[#edf1f8]" />
                    ) : (
                      stat.value
                    )}
                  </h2>

                  <p className="mt-2 text-xs text-slate-400">
                    {stat.description}
                  </p>
                </div>
              );
            })}
          </section>

          {/* Activity and detection charts */}
          <section className="mb-8 grid gap-5 xl:grid-cols-[1.7fr_1fr]">

            {/* Activity chart */}
            <div className="min-w-0 rounded-2xl border border-[#e2eaf7] bg-white p-5 shadow-sm shadow-blue-950/2 sm:p-7">
              <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <div className="flex items-center gap-2">
                    <Activity size={18} className="text-[#3978dc]" />
                    <h2 className="font-semibold text-[#102b59]">
                      Analysis Activity
                    </h2>
                  </div>

                  <p className="mt-1 text-xs text-slate-400">
                    Track your analysis and threat detection activity
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex rounded-xl border border-[#e2eaf7] bg-[#f8faff] p-1">
                    {[
                      { label: "7D", value: "7d" },
                      { label: "30D", value: "30d" },
                      { label: "All", value: "all" },
                    ].map((item) => (
                      <button
                        key={item.value}
                        onClick={() => setPeriod(item.value)}
                        className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                          period === item.value
                            ? "bg-white text-[#3978dc] shadow-sm"
                            : "text-slate-400 hover:text-[#102b59]"
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>

                  <div className="flex rounded-xl border border-[#e2eaf7] bg-[#f8faff] p-1">
                    <button
                      onClick={() => setActivityType("area")}
                      title="Area chart"
                      className={`cursor-pointer rounded-lg p-2 transition ${
                        activityType === "area"
                          ? "bg-white text-[#3978dc] shadow-sm"
                          : "text-slate-400 hover:text-[#102b59]"
                      }`}
                    >
                      <Activity size={15} />
                    </button>

                    <button
                      onClick={() => setActivityType("line")}
                      title="Line chart"
                      className={`cursor-pointer rounded-lg p-2 transition ${
                        activityType === "line"
                          ? "bg-white text-[#3978dc] shadow-sm"
                          : "text-slate-400 hover:text-[#102b59]"
                      }`}
                    >
                      <TrendingUp size={15} />
                    </button>
                  </div>
                </div>
              </div>

              <div className="mb-5 flex items-end justify-between">
                <div>
                  <h3 className="text-3xl font-bold text-[#102b59]">
                    {filteredAnalyses.length}
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Analyses in selected period
                  </p>
                </div>

                <div className="flex flex-wrap gap-4">
                  <span className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="h-2 w-2 rounded-full bg-[#3978dc]" />
                    Analyses
                  </span>
                  <span className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="h-2 w-2 rounded-full bg-red-400" />
                    Threats
                  </span>
                </div>
              </div>

              <div className="h-70 w-full">
                {loading ? (
                  <div className="h-full animate-pulse rounded-xl bg-[#f8faff]" />
                ) : filteredAnalyses.length === 0 ? (
                  <EmptyChart message="Try another date range or analyze a file." />
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    {activityType === "area" ? (
                      <AreaChart
                        data={activityData}
                        margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                      >
                        <defs>
                          <linearGradient
                            id="analysisGradient"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                          >
                            <stop
                              offset="0%"
                              stopColor={BLUE}
                              stopOpacity={0.25}
                            />
                            <stop
                              offset="95%"
                              stopColor={BLUE}
                              stopOpacity={0}
                            />
                          </linearGradient>

                          <linearGradient
                            id="threatGradient"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                          >
                            <stop
                              offset="0%"
                              stopColor={RED}
                              stopOpacity={0.2}
                            />
                            <stop
                              offset="95%"
                              stopColor={RED}
                              stopOpacity={0}
                            />
                          </linearGradient>
                        </defs>

                        <CartesianGrid
                          stroke="#edf1f8"
                          strokeDasharray="4 5"
                          vertical={false}
                        />

                        <XAxis
                          dataKey="label"
                          axisLine={false}
                          tickLine={false}
                          tick={{ fill: "#94a3b8", fontSize: 11 }}
                          dy={10}
                          minTickGap={20}
                        />

                        <YAxis
                          allowDecimals={false}
                          axisLine={false}
                          tickLine={false}
                          tick={{ fill: "#94a3b8", fontSize: 11 }}
                        />

                        <Tooltip content={<CustomTooltip />} />

                        <Area
                          type="monotone"
                          dataKey="analyses"
                          name="Analyses"
                          stroke={BLUE}
                          strokeWidth={2.5}
                          fill="url(#analysisGradient)"
                          activeDot={{
                            r: 6,
                            stroke: "#fff",
                            strokeWidth: 3,
                          }}
                        />

                        <Area
                          type="monotone"
                          dataKey="threats"
                          name="Threats"
                          stroke={RED}
                          strokeWidth={2}
                          fill="url(#threatGradient)"
                          activeDot={{
                            r: 5,
                            stroke: "#fff",
                            strokeWidth: 2,
                          }}
                        />
                      </AreaChart>
                    ) : (
                      <LineChart
                        data={activityData}
                        margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                      >
                        <CartesianGrid
                          stroke="#edf1f8"
                          strokeDasharray="4 5"
                          vertical={false}
                        />

                        <XAxis
                          dataKey="label"
                          axisLine={false}
                          tickLine={false}
                          tick={{ fill: "#94a3b8", fontSize: 11 }}
                          dy={10}
                          minTickGap={20}
                        />

                        <YAxis
                          allowDecimals={false}
                          axisLine={false}
                          tickLine={false}
                          tick={{ fill: "#94a3b8", fontSize: 11 }}
                        />

                        <Tooltip content={<CustomTooltip />} />

                        <Line
                          type="monotone"
                          dataKey="analyses"
                          name="Analyses"
                          stroke={BLUE}
                          strokeWidth={3}
                          dot={false}
                          activeDot={{ r: 6 }}
                        />

                        <Line
                          type="monotone"
                          dataKey="threats"
                          name="Threats"
                          stroke={RED}
                          strokeWidth={2.5}
                          dot={false}
                          activeDot={{ r: 5 }}
                        />
                      </LineChart>
                    )}
                  </ResponsiveContainer>
                )}
              </div>
            </div>

            {/* Detection donut chart */}
            <div className="rounded-2xl border border-[#e2eaf7] bg-white p-5 shadow-sm shadow-blue-950/2 sm:p-7">
              <div className="mb-5 flex items-center gap-2">
                <PieIcon size={18} className="text-[#3978dc]" />
                <div>
                  <h2 className="font-semibold text-[#102b59]">
                    Detection Overview
                  </h2>
                  <p className="mt-1 text-xs text-slate-400">
                    Real vs. potentially manipulated
                  </p>
                </div>
              </div>

              <div className="relative h-57.5">
                {loading ? (
                  <div className="mx-auto mt-5 h-44 w-44 animate-pulse rounded-full bg-[#f0f4fb]" />
                ) : chartTotal === 0 ? (
                  <EmptyChart message="No detection data yet." />
                ) : (
                  <>
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={detectionData}
                          dataKey="value"
                          nameKey="name"
                          cx="50%"
                          cy="50%"
                          innerRadius={66}
                          outerRadius={95}
                          paddingAngle={5}
                          cornerRadius={5}
                          stroke="none"
                          activeShape={{
                            outerRadius: 103,
                            stroke: "#fff",
                            strokeWidth: 3,
                          }}
                        >
                          {detectionData.map((entry) => (
                            <Cell
                              key={entry.name}
                              fill={entry.color}
                            />
                          ))}
                        </Pie>

                        <Tooltip
                          formatter={(value, name) => [
                            `${value} files`,
                            name,
                          ]}
                          contentStyle={{
                            borderRadius: "12px",
                            border: "1px solid #e2eaf7",
                            boxShadow: "0 8px 25px rgba(16,43,89,0.08)",
                            fontSize: "12px",
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>

                    <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-3xl font-bold text-[#102b59]">
                        {chartTotal}
                      </span>
                      <span className="text-xs text-slate-400">
                        Total files
                      </span>
                    </div>
                  </>
                )}
              </div>

              <div className="mt-3 space-y-4">
                {detectionData.map((item) => {
                  const percentage =
                    chartTotal > 0
                      ? (item.value / chartTotal) * 100
                      : 0;

                  return (
                    <div
                      key={item.name}
                      className="flex items-center justify-between"
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className="h-3 w-3 rounded-full"
                          style={{ background: item.color }}
                        />
                        <span className="text-sm text-slate-500">
                          {item.name}
                        </span>
                      </div>

                      <div className="text-right">
                        <span className="text-sm font-semibold text-[#102b59]">
                          {item.value}
                        </span>
                        <span className="ml-2 text-xs text-slate-400">
                          {percentage.toFixed(0)}%
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* File type and confidence */}
          <section className="mb-8 grid gap-5 lg:grid-cols-2">

            {/* File type bar chart */}
            <div className="rounded-2xl border border-[#e2eaf7] bg-white p-5 shadow-sm shadow-blue-950/2 sm:p-7">
              <div className="mb-6 flex items-center gap-2">
                <BarChart3 size={18} className="text-[#3978dc]" />
                <div>
                  <h2 className="font-semibold text-[#102b59]">
                    File Type Distribution
                  </h2>
                  <p className="mt-1 text-xs text-slate-400">
                    Types of media you've analyzed
                  </p>
                </div>
              </div>

              <div className="h-57.5">
                {loading ? (
                  <div className="h-full animate-pulse rounded-xl bg-[#f8faff]" />
                ) : total === 0 ? (
                  <EmptyChart message="Upload files to see distribution." />
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={fileTypeData}
                      margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                    >
                      <CartesianGrid
                        stroke="#edf1f8"
                        strokeDasharray="4 5"
                        vertical={false}
                      />

                      <XAxis
                        dataKey="name"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: "#64748b", fontSize: 12 }}
                        dy={10}
                      />

                      <YAxis
                        allowDecimals={false}
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: "#94a3b8", fontSize: 11 }}
                      />

                      <Tooltip
                        cursor={{ fill: "#f5f8ff" }}
                        contentStyle={{
                          borderRadius: "12px",
                          border: "1px solid #e2eaf7",
                          fontSize: "12px",
                        }}
                      />

                      <Bar
                        dataKey="files"
                        name="Files"
                        radius={[7, 7, 0, 0]}
                        maxBarSize={55}
                      >
                        {fileTypeData.map((item, index) => (
                          <Cell
                            key={item.name}
                            fill={[BLUE, INDIGO, SKY][index]}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>

            {/* Confidence overview */}
            <div className="relative overflow-hidden rounded-2xl border border-[#dce8fb] bg-linear-to-br from-white via-[#f6f9ff] to-[#edf4ff] p-5 shadow-sm shadow-blue-950/2 sm:p-7">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-blue-200/20 blur-3xl" />

              <div className="relative">
                <div className="mb-6 flex items-center gap-2">
                  <TrendingUp size={18} className="text-[#3978dc]" />
                  <h2 className="font-semibold text-[#102b59]">
                    Model Confidence
                  </h2>
                </div>

                <p className="text-sm text-slate-500">
                  Average confidence across all your analyses
                </p>

                <div className="mt-7 flex items-end gap-2">
                  <span className="text-5xl font-bold tracking-tight text-[#102b59]">
                    {loading ? "—" : averageConfidence}
                  </span>
                  <span className="mb-1 text-xl font-semibold text-[#3978dc]">
                    %
                  </span>
                </div>

                <div className="mt-5 h-3 overflow-hidden rounded-full bg-white shadow-inner">
                  <div
                    className="h-full rounded-full bg-linear-to-r from-[#4f8cff] to-blue-600 transition-all duration-700"
                    style={{
                      width: `${Math.min(
                        100,
                        Number(averageConfidence)
                      )}%`,
                    }}
                  />
                </div>

                <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
                  <span>0%</span>
                  <span>100%</span>
                </div>

                <div className="mt-7 flex items-start gap-3 rounded-xl border border-[#dce8fb] bg-white/80 p-4">
                  <ShieldCheck
                    size={19}
                    className="mt-0.5 shrink-0 text-[#3978dc]"
                  />
                  <p className="text-xs leading-5 text-slate-500">
                    Confidence represents the model's certainty in its
                    predictions. It is not a guarantee of accuracy.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Recent analyses */}
          <section className="overflow-hidden rounded-2xl border border-[#e2eaf7] bg-white shadow-sm shadow-blue-950/2">
            <div className="flex flex-col justify-between gap-4 border-b border-[#edf1f8] p-5 sm:flex-row sm:items-center sm:px-7">
              <div>
                <div className="flex items-center gap-2">
                  <Clock3 size={18} className="text-[#3978dc]" />
                  <h2 className="font-semibold text-[#102b59]">
                    Recent Analyses
                  </h2>
                </div>

                <p className="mt-1 text-xs text-slate-400">
                  Your latest file detection reports
                </p>
              </div>

              <button
                onClick={() => navigate("/history")}
                className="flex w-fit cursor-pointer items-center gap-2 text-sm font-semibold text-[#3978dc] transition hover:text-blue-700"
              >
                View all
                <ArrowRight size={16} />
              </button>
            </div>

            {loading ? (
              <div className="flex items-center justify-center py-16">
                <div className="h-7 w-7 animate-spin rounded-full border-2 border-[#dce5f2] border-t-[#3978dc]" />
              </div>
            ) : recentAnalyses.length === 0 ? (
              <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#edf3ff] text-[#3978dc]">
                  <ScanSearch size={25} />
                </div>

                <h3 className="font-semibold text-[#102b59]">
                  No analyses yet
                </h3>

                <p className="mt-2 max-w-sm text-sm text-slate-400">
                  Upload your first file to start detecting manipulated
                  media and tracking your results here.
                </p>

                <button
                  onClick={() => navigate("/upload")}
                  className="mt-5 flex cursor-pointer items-center gap-2 rounded-xl bg-linear-to-b from-[#4f8cff] to-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:shadow-md"
                >
                  Upload a File
                  <ArrowRight size={15} />
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-162.5 text-left text-sm">
                  <thead className="bg-[#fbfcff] text-xs font-semibold uppercase tracking-wider text-slate-400">
                    <tr>
                      <th className="px-6 py-4">File</th>
                      <th className="px-6 py-4">Type</th>
                      <th className="px-6 py-4">Result</th>
                      <th className="px-6 py-4">Confidence</th>
                      <th className="px-6 py-4">Date</th>
                      <th className="px-6 py-4 text-right">Action</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-[#edf1f8]">
                    {recentAnalyses.map((a) => {
                      const isReal = a.result === "Real";
                      const Icon = getFileIcon(a.fileType);

                      return (
                        <tr
                          key={a._id}
                          onClick={() =>
                            navigate(`/result/${a._id}`)
                          }
                          className="cursor-pointer transition hover:bg-[#f8faff]"
                        >
                          <td className="px-6 py-4">
                            <div className="flex max-w-55 items-center gap-3">
                              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf3ff] text-[#3978dc]">
                                <Icon size={17} />
                              </div>

                              <span className="truncate font-medium text-[#102b59]">
                                {a.fileName}
                              </span>
                            </div>
                          </td>

                          <td className="px-6 py-4 text-slate-500">
                            {a.fileType}
                          </td>

                          <td className="px-6 py-4">
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
                                isReal
                                  ? "bg-blue-50 text-blue-600"
                                  : "bg-red-50 text-red-600"
                              }`}
                            >
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${
                                  isReal ? "bg-blue-500" : "bg-red-500"
                                }`}
                              />
                              {a.result}
                            </span>
                          </td>

                          <td className="px-6 py-4 font-semibold text-[#102b59]">
                            {a.confidence}%
                          </td>

                          <td className="whitespace-nowrap px-6 py-4 text-slate-500">
                            {formatDate(a.createdAt)}
                          </td>

                          <td className="px-6 py-4 text-right">
                            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-[#edf3ff] hover:text-[#3978dc]">
                              <ArrowUpRight size={16} />
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {/* Footer note */}
          <div className="mt-6 flex flex-col gap-3 rounded-xl border border-[#dce8fb] bg-[#f0f5ff] p-4 sm:flex-row sm:items-center">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#3978dc] shadow-sm">
              <ShieldCheck size={19} />
            </div>

            <div>
              <p className="text-sm font-semibold text-[#102b59]">
                Your security overview
              </p>
              <p className="mt-0.5 text-xs leading-5 text-slate-500">
                Monitor your detection activity and manage protected
                files from one place.
              </p>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default Dashboard;