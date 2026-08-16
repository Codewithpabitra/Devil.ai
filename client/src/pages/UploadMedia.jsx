import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import api from "../api/axios";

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
    <div className="flex min-h-screen bg-slate-950">
      <Navbar />
      <div className="flex-1 p-8">
        <h1 className="text-2xl font-bold text-white mb-1">
          Upload Multimedia
        </h1>
        <p className="text-slate-400 mb-6">Upload an image file for analysis</p>

        <div
          onDragOver={handleDrag}
          onDragLeave={handleDrag}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-xl p-12 text-center transition-colors ${
            dragActive
              ? "border-purple-500 bg-purple-950/20"
              : "border-slate-700 bg-slate-900"
          }`}
        >
          {file ? (
            <p className="text-white mb-4">{file.name}</p>
          ) : (
            <>
              <p className="text-slate-400 mb-4">
                Drag & Drop your file here or
              </p>
            </>
          )}

          <label className="inline-block bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded cursor-pointer text-sm font-medium">
            Choose File
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFileSelect}
              className="hidden"
            />
          </label>

          <p className="text-slate-500 text-xs mt-4">
            Supported formats: JPG, PNG, WEBP · Max file size: 10MB
          </p>
        </div>

        {error && (
          <p className="text-red-400 text-sm mt-4 bg-red-950/50 p-2 rounded">
            {error}
          </p>
        )}

        {file && (
          <button
            onClick={handleUpload}
            disabled={loading}
            className="mt-6 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white px-6 py-2 rounded font-medium"
          >
            {loading ? "Analyzing..." : "Analyze File"}
          </button>
        )}
      </div>
    </div>
  );
};

export default UploadMedia;
