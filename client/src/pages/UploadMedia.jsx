import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import api from "../api/axios";
import {
  UploadCloud,
  Image as ImageIcon,
  FileCheck2,
  X,
  ShieldCheck,
} from "lucide-react";

const UploadMedia = () => {
  const [file, setFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(e.type === "dragover");
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    setError("");

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await api.post("/media/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      navigate(`/result/${res.data._id}`, { state: { analysis: res.data } });
    } catch (err) {
      setError(err.response?.data?.message || "Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-[#f7f9fd]">
    <Navbar />

    <main className="relative min-w-0 flex-1 overflow-hidden px-5 py-12 sm:px-8 sm:py-16">
        {/* Background decoration */}
        <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-blue-200/30 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-indigo-200/20 blur-[120px]" />

        <div className="relative z-10 mx-auto max-w-3xl">
          {/* Heading */}
          <div className="mb-9">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#dce7f8] bg-white px-3 py-1.5 text-xs font-medium text-[#3978dc]">
              <ShieldCheck size={14} />
              Media authenticity analysis
            </div>

            <h1 className="text-3xl font-semibold tracking-tight text-[#102b59] sm:text-4xl">
              Upload your media
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">
              Check your images for potential manipulation and AI-generated
              content. Upload a file to get started.
            </p>
          </div>

          {/* Upload card */}
          <div className="rounded-2xl border border-[#e2eaf7] bg-white p-5 shadow-[0_12px_45px_rgba(35,75,140,0.05)] sm:p-8">
            <div
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              className={`flex min-h-70 flex-col items-center justify-center rounded-xl border-2 border-dashed px-5 py-10 text-center transition-all duration-200 sm:min-h-80 ${
                dragActive
                  ? "border-[#4f8cff] bg-[#edf3ff]"
                  : "border-[#d5e1f1] bg-[#fbfcff] hover:border-[#8bb0ec] hover:bg-[#f7faff]"
              }`}
            >
              <div
                className={`mb-5 flex h-16 w-16 items-center justify-center rounded-2xl transition-colors ${
                  dragActive
                    ? "bg-blue-100 text-[#3978dc]"
                    : "bg-[#edf3ff] text-[#3978dc]"
                }`}
              >
                {file ? (
                  <FileCheck2 size={30} strokeWidth={1.6} />
                ) : (
                  <UploadCloud size={30} strokeWidth={1.6} />
                )}
              </div>

              {file ? (
                <>
                  <h2 className="max-w-full break-all text-base font-semibold text-[#102b59]">
                    {file.name}
                  </h2>

                  <p className="mt-2 text-xs text-slate-400">
                    {(file.size / (1024 * 1024)).toFixed(2)} MB · Ready for
                    analysis
                  </p>
                </>
              ) : (
                <>
                  <h2 className="text-base font-semibold text-[#102b59]">
                    Drag and drop your image here
                  </h2>

                  <p className="mt-2 text-sm text-slate-400">
                    or choose a file from your device
                  </p>
                </>
              )}

              <label className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#dce5f2] bg-white px-5 py-2.5 text-sm font-medium text-[#143e9c] shadow-sm transition hover:border-[#a9c5ed] hover:bg-[#f5f8ff]">
                <ImageIcon size={16} />
                {file ? "Choose another file" : "Browse files"}

                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleFileSelect}
                  className="hidden"
                />
              </label>

              <p className="mt-6 text-xs text-slate-400">
                Supported formats: JPG, PNG, WEBP
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Maximum file size: 10 MB
              </p>
            </div>

            {/* Error */}
            {error && (
              <div className="mt-5 rounded-lg border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
                {error}
              </div>
            )}

            {/* Analyze button */}
            {file && (
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-slate-400">
                  Your image is ready to be analyzed.
                </p>

                <button
                  onClick={handleUpload}
                  disabled={loading}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-linear-to-b from-[#4f8cff] to-blue-600 px-6 py-3 text-sm font-medium text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:to-blue-500 hover:shadow-md hover:shadow-blue-500/20 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <ShieldCheck size={16} />
                      Analyze image
                    </>
                  )}
                </button>
              </div>
            )}
          </div>

          {/* Bottom note */}
          <div className="mt-6 flex items-start gap-2.5 px-1">
            <ShieldCheck
              size={16}
              className="mt-0.5 shrink-0 text-[#3978dc]"
            />
            <p className="text-xs leading-5 text-slate-400">
              Upload an image to begin authenticity analysis. Supported image
              formats are JPG, PNG, and WEBP.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default UploadMedia;