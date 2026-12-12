import { useState } from "react";
import Navbar from "../components/Navbar";
import api from "../api/axios";
import { Link } from "react-router-dom"

const Encrypt = () => {
  const [file, setFile] = useState(null);
  const [secretKey, setSecretKey] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [preview, setPreview] = useState(null);

  const handleEncrypt = async () => {
    setPreview(null);

    if (!file || !secretKey) {
      setError("Select a file and enter a secret key");
      return;
    }
    setLoading(true);
    setError("");
    setSaved(false);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("secretKey", secretKey);

    try {
      const res = await api.post("/crypto/encrypt", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        responseType: "blob",
      });

      const isImage = res.data.type === "image/png";
      const baseName = file.name.replace(/\.[^.]+$/, "");
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", isImage ? `${baseName}-encrypted.png` : `${file.name}.enc`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      setSaved(true);
      if (isImage) setPreview(url);

    } catch (err) {
      setError("Encryption failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-950">
      <Navbar />
      <div className="flex-1 p-8 max-w-xl">
        <h1 className="text-2xl font-bold text-white mb-1">Encrypt File</h1>
        <p className="text-slate-400 mb-6">
          Upload a file and set a secret key to protect it
        </p>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <label className="inline-block bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded cursor-pointer text-sm font-medium mb-4">
            Choose File
            <input
              type="file"
              onChange={(e) => setFile(e.target.files[0])}
              className="hidden"
            />
          </label>
          {file && <p className="text-slate-300 text-sm mb-4">{file.name}</p>}

          <label className="text-slate-300 text-sm">Secret Key</label>
          <input
            type="password"
            value={secretKey}
            onChange={(e) => setSecretKey(e.target.value)}
            placeholder="Enter your secret key"
            className="w-full mt-1 mb-4 p-2 rounded bg-slate-800 text-white outline-none"
          />

          {error && (
            <p className="text-red-400 text-sm mb-4 bg-red-950/50 p-2 rounded">
              {error}
            </p>
          )}

          {saved && (
            <p className="text-emerald-400 text-sm mb-4 bg-emerald-950/40 p-2 rounded">
              Encrypted and saved to your{" "}
              <Link to="/vault" className="underline">Vault</Link>.
            </p>
          )}

          {preview && (
            <img src={preview} alt="Encrypted preview" className="rounded-lg border border-slate-800 mb-4 max-h-64 w-full object-cover" />
          )}

          <button
            onClick={handleEncrypt}
            disabled={loading}
            className="w-full bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white py-2 rounded font-medium"
          >
            {loading ? "Encrypting..." : "Encrypt"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Encrypt;