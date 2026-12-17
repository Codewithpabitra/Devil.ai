import { useEffect, useState } from "react";
import { Lock, Unlock, Trash2, Download, ShieldCheck, FileText } from "lucide-react";
import Navbar from "../components/Navbar";
import api from "../api/axios";

const formatSize = (bytes) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

// Decorative placeholder seeded from the id. It is NOT derived from the file's content.
const gradientFor = (id) => {
  const n = parseInt(id.slice(-6), 16);
  return `linear-gradient(135deg, hsl(${n % 360} 70% 55%), hsl(${(n * 7) % 360} 70% 40%))`;
};

const VaultCard = ({ file, onDeleted }) => {
  const [open, setOpen] = useState(false);
  const [secretKey, setSecretKey] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [unlocked, setUnlocked] = useState(null);
  const [revealed, setRevealed] = useState(false);

  // blur-to-sharp transition after unlocking
  useEffect(() => {
    if (!unlocked) {
      setRevealed(false);
      return;
    }
    const t = setTimeout(() => setRevealed(true), 50);
    return () => clearTimeout(t);
  }, [unlocked]);

  // free the decrypted file from memory when locking again or leaving the page
  useEffect(() => {
    return () => {
      if (unlocked?.url) URL.revokeObjectURL(unlocked.url);
    };
  }, [unlocked]);

  const handleUnlock = async (e) => {
    e.preventDefault();
    if (!secretKey) return;
    setLoading(true);
    setError("");
    try {
      const res = await api.post(
        `/vault/${file._id}/unlock`,
        { secretKey },
        { responseType: "blob" }
      );
      const mime = res.headers["x-original-mime"] || "application/octet-stream";
      setUnlocked({
        name: decodeURIComponent(res.headers["x-original-name"] || "file"),
        mime,
        url: URL.createObjectURL(new Blob([res.data], { type: mime })),
      });
      setSecretKey("");
      setOpen(false);
    } catch (err) {
      let message = "Unlock failed";
      const data = err.response?.data;
      if (data instanceof Blob) {
        try {
          message = JSON.parse(await data.text()).message || message;
        } catch {}
      } else if (!err.response) {
        message = "Cannot reach the server";
      }
      if (err.response?.status === 401) message = "Session expired, please log in again";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Delete this encrypted file permanently?")) return;
    try {
      await api.delete(`/vault/${file._id}`);
      onDeleted(file._id);
    } catch {
      setError("Delete failed");
    }
  };

  const isImage = unlocked?.mime.startsWith("image/");

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 flex flex-col">
      <div className="relative h-36 overflow-hidden rounded-lg bg-slate-800">
        {unlocked ? (
          isImage ? (
            <img
              src={unlocked.url}
              alt={unlocked.name}
              className={`h-full w-full object-cover transition duration-700 ${
                revealed ? "blur-none" : "blur-xl"
              }`}
            />
          ) : (
            <div className="h-full flex items-center justify-center text-slate-300">
              <FileText size={36} />
            </div>
          )
        ) : (
          <>
            <div
              className="absolute inset-0 scale-125 blur-xl"
              style={{ background: gradientFor(file._id) }}
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/30">
              <Lock className="text-white/90" size={28} />
            </div>
          </>
        )}
      </div>

      <p className="mt-3 text-sm text-white truncate">
        {unlocked ? unlocked.name : file.maskedName}
      </p>
      <div className="flex justify-between text-xs text-slate-500">
        <span>{formatSize(file.size)}</span>
        <span>{new Date(file.createdAt).toLocaleDateString()}</span>
      </div>

      {unlocked && (
        <p className="mt-2 flex items-center gap-1 text-xs text-emerald-400">
          <ShieldCheck size={14} /> SHA-256 verified
        </p>
      )}

      {error && <p className="mt-2 text-xs text-red-400">{error}</p>}

      {open && !unlocked && (
        <form onSubmit={handleUnlock} className="mt-3 flex gap-2">
          <input
            type="password"
            value={secretKey}
            onChange={(e) => setSecretKey(e.target.value)}
            placeholder="Secret key"
            autoFocus
            className="flex-1 min-w-0 p-2 rounded bg-slate-800 text-white text-sm outline-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-3 rounded bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white text-sm"
          >
            {loading ? "..." : "Decrypt"}
          </button>
        </form>
      )}

      <div className="mt-3 flex items-center gap-2">
        {unlocked ? (
          <>
            <a
              href={unlocked.url}
              download={unlocked.name}
              className="flex items-center gap-1 px-3 py-1.5 rounded bg-purple-600 hover:bg-purple-700 text-white text-xs"
            >
              <Download size={14} /> Download
            </a>
            <button
              onClick={() => setUnlocked(null)}
              className="flex items-center gap-1 px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs"
            >
              <Lock size={14} /> Lock again
            </button>
          </>
        ) : (
          <button
            onClick={() => {
              setOpen(!open);
              setError("");
            }}
            className="flex items-center gap-1 px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs"
          >
            <Unlock size={14} /> Unlock
          </button>
        )}
        <button
          onClick={handleDelete}
          aria-label="Delete"
          className="ml-auto text-slate-500 hover:text-red-400"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
};

const Vault = () => {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/vault")
      .then((res) => setFiles(res.data))
      .catch(() => setFiles([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="flex min-h-screen bg-slate-950">
      <Navbar />
      <div className="flex-1 p-4 pt-16 md:p-8">
        <h1 className="text-2xl font-bold text-white mb-1">Encrypted Vault</h1>
        <p className="text-slate-400 mb-6">
          Files you encrypted stay blurred and unnamed until you unlock them with their secret key.
        </p>

        {loading ? (
          <p className="text-slate-500 text-sm">Loading...</p>
        ) : files.length === 0 ? (
          <p className="text-slate-500 text-sm">
            No encrypted files yet. Encrypt a file and it will appear here.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {files.map((f) => (
              <VaultCard
                key={f._id}
                file={f}
                onDeleted={(id) => setFiles((prev) => prev.filter((x) => x._id !== id))}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Vault;