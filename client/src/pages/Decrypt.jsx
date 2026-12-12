import { useState } from "react";
import Navbar from "../components/Navbar";
import api from "../api/axios";

const Decrypt = () => {
  const [file, setFile] = useState(null);
  const [secretKey, setSecretKey] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleDecrypt = async () => {
    if (!file || !secretKey) {
      setError("Select a file and enter your secret key");
      return;
    }
    setLoading(true);
    setError("");

    const formData = new FormData();
    formData.append("file", file);
    formData.append("secretKey", secretKey);

    try {
      const res = await api.post("/crypto/decrypt", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        responseType: "blob",
      });

      // Name the result correctly: noise PNG -> original image type, .enc -> original name
      const ext = res.headers["x-detected-ext"];
      const isNoisePng = /\.png$/i.test(file.name);
      const downloadName =
        isNoisePng && ext
          ? `${file.name.replace(/(-encrypted)?\.png$/i, "")}-decrypted.${ext}`
          : file.name.replace(/\.enc$/, "");

      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", downloadName);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      setError("Decryption failed — wrong key or corrupted file");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-950">
      <Navbar />
      <div className="flex-1 p-4 pt-16 md:p-8 max-w-xl">
        <h1 className="text-2xl font-bold text-white mb-1">Decrypt File</h1>
        <p className="text-slate-400 mb-6">
          Upload an encrypted image (the noise PNG) or an .enc file, then enter
          the secret key to unlock it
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

          <button
            onClick={handleDecrypt}
            disabled={loading}
            className="w-full bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white py-2 rounded font-medium"
          >
            {loading ? "Decrypting..." : "Decrypt"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Decrypt;