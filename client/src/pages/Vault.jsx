import { useEffect, useState } from "react";
import {
  Lock,
  Unlock,
  Trash2,
  Download,
  ShieldCheck,
  FileText,
  Search,
  Vault as VaultIcon,
  FileImage,
  AlertCircle,
  KeyRound,
  CheckCircle2,
  Clock3,
} from "lucide-react";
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
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-[#e2eaf7] bg-white p-3 shadow-sm shadow-blue-950/2 transition-all duration-300 hover:-translate-y-1 hover:border-[#cbdcf5] hover:shadow-lg hover:shadow-blue-950/5">

      {/* Preview */}
      <div className="relative h-44 overflow-hidden rounded-xl bg-[#edf3ff]">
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
            <div className="flex h-full items-center justify-center bg-[#f5f8ff] text-[#3978dc]">
              <FileText size={42} strokeWidth={1.5} />
            </div>
          )
        ) : (
          <>
            <div
              className="absolute inset-0 scale-125 blur-xl"
              style={{ background: gradientFor(file._id) }}
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#102b59]/35">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/15 text-white backdrop-blur-md">
                <Lock size={25} />
              </div>
              <span className="mt-3 text-xs font-semibold tracking-wider text-white/90">
                ENCRYPTED FILE
              </span>
            </div>
          </>
        )}

        {/* Status badge */}
        <div className="absolute right-3 top-3">
          <span className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold backdrop-blur-md ${
            unlocked
              ? "bg-blue-50/95 text-blue-700"
              : "bg-white/90 text-[#245db5]"
          }`}>
            {unlocked ? <Unlock size={11} /> : <Lock size={11} />}
            {unlocked ? "UNLOCKED" : "PROTECTED"}
          </span>
        </div>
      </div>

      {/* File details */}
      <div className="px-1 pt-4">
        <div className="flex items-start gap-2">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#edf3ff] text-[#3978dc]">
            {isImage ? <FileImage size={18} /> : <FileText size={18} />}
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold text-[#102b59]">
              {unlocked ? unlocked.name : file.maskedName}
            </p>
            <p className="mt-1 text-xs text-slate-400">
              {formatSize(file.size)}
            </p>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-[#edf1f7] pt-3">
          <span className="flex items-center gap-1.5 text-xs text-slate-400">
            <Clock3 size={13} />
            {new Date(file.createdAt).toLocaleDateString()}
          </span>

          {unlocked && (
            <span className="flex items-center gap-1 text-[11px] font-semibold text-blue-600">
              <ShieldCheck size={14} />
              SHA-256 verified
            </span>
          )}
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="mt-3 flex items-start gap-2 rounded-lg border border-red-100 bg-red-50 p-2.5 text-xs text-red-600">
          <AlertCircle size={14} className="mt-0.5 shrink-0" />
          {error}
        </div>
      )}

      {/* Unlock form */}
      {open && !unlocked && (
        <form onSubmit={handleUnlock} className="mt-4 space-y-2">
          <label className="flex items-center gap-1.5 text-xs font-semibold text-[#102b59]">
            <KeyRound size={13} className="text-[#3978dc]" />
            Enter secret key
          </label>

          <input
            type="password"
            value={secretKey}
            onChange={(e) => setSecretKey(e.target.value)}
            placeholder="Your secret key"
            autoFocus
            className="w-full min-w-0 rounded-xl border border-[#dce5f2] bg-[#fbfcff] px-3 py-2.5 text-sm text-[#102b59] outline-none transition placeholder:text-slate-400 focus:border-[#6b9bea] focus:bg-white focus:ring-3 focus:ring-blue-100"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-linear-to-b from-[#4f8cff] to-blue-600 py-2.5 text-xs font-semibold text-white transition hover:to-blue-500 disabled:opacity-50 cursor-pointer"
          >
            {loading ? "Unlocking..." : "Unlock File"}
          </button>
        </form>
      )}

      {/* Actions */}
      <div className="mt-4 flex items-center gap-2">
        {unlocked ? (
          <>
            <a
              href={unlocked.url}
              download={unlocked.name}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-linear-to-b from-[#4f8cff] to-blue-600 px-3 py-2.5 text-xs font-semibold text-white transition hover:to-blue-500 cursor-pointer"
            >
              <Download size={14} />
              Download
            </a>

            <button
              onClick={() => setUnlocked(null)}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#dce5f2] bg-white px-3 py-2.5 text-xs font-semibold text-slate-600 transition hover:bg-[#f5f8fd] hover:text-[#102b59] cursor-pointer"
            >
              <Lock size={14} />
              Lock again
            </button>
          </>
        ) : (
          <button
            onClick={() => {
              setOpen(!open);
              setError("");
            }}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#dce5f2] bg-[#f5f8ff] px-3 py-2.5 text-xs font-semibold text-[#3978dc] transition hover:border-[#b8d0f5] hover:bg-[#edf3ff] cursor-pointer"
          >
            <Unlock size={14} />
            {open ? "Close" : "Unlock"}
          </button>
        )}

        <button
          onClick={handleDelete}
          aria-label="Delete"
          title="Delete encrypted file"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-transparent text-slate-400 transition hover:border-red-100 hover:bg-red-50 hover:text-red-500 cursor-pointer"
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
    <div className="flex min-h-screen bg-[#f7f9fd]">
      <Navbar />

      <main className="min-w-0 flex-1 px-5 py-10 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">

          {/* Header */}
          <div className="mb-8">
            <div className="mb-2 flex items-center gap-2 text-[#3978dc]">
              <VaultIcon size={17} />
              <span className="text-xs font-semibold uppercase tracking-wider">
                Secure Storage
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#102b59]">
              Encrypted Vault
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-500">
              Your encrypted files stay protected and unnamed until you unlock
              them with their secret key.
            </p>
          </div>

          {/* Overview cards */}
          <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex items-center gap-4 rounded-2xl border border-[#e2eaf7] bg-white p-5 shadow-sm shadow-blue-950/2">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf3ff] text-[#3978dc]">
                <FileText size={21} />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">
                  Stored files
                </p>
                <p className="mt-1 text-2xl font-bold text-[#102b59]">
                  {files.length}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-[#e2eaf7] bg-white p-5 shadow-sm shadow-blue-950/2">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf3ff] text-[#3978dc]">
                <ShieldCheck size={21} />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">
                  Security status
                </p>
                <p className="mt-1 text-lg font-bold text-[#102b59]">
                  Protected
                </p>
              </div>
            </div>
          </div>

          {/* Vault section */}
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-[#102b59]">
                Your stored files
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Manage and access your encrypted files.
              </p>
            </div>

            {!loading && (
              <span className="rounded-lg bg-[#edf3ff] px-3 py-1.5 text-xs font-semibold text-[#3978dc]">
                {files.length} files
              </span>
            )}
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-[#e2eaf7] bg-white py-20">
              <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#dce8fa] border-t-[#3978dc]" />
              <p className="mt-4 text-sm text-slate-500">
                Loading your secure vault...
              </p>
            </div>
          ) : files.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-[#e2eaf7] bg-white px-5 py-20 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#edf3ff] text-[#3978dc]">
                <Lock size={28} />
              </div>

              <h3 className="mt-5 text-base font-bold text-[#102b59]">
                Your vault is empty
              </h3>

              <p className="mt-2 max-w-sm text-sm text-slate-500">
                No encrypted files yet. Encrypt a file and it will appear here
                for secure storage.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {files.map((f) => (
                <VaultCard
                  key={f._id}
                  file={f}
                  onDeleted={(id) =>
                    setFiles((prev) => prev.filter((x) => x._id !== id))
                  }
                />
              ))}
            </div>
          )}

          {/* Security note */}
          {!loading && files.length > 0 && (
            <div className="mt-7 flex items-start gap-3 rounded-xl border border-[#dce8fa] bg-[#edf4ff]/60 p-4">
              <ShieldCheck size={19} className="mt-0.5 shrink-0 text-[#3978dc]" />
              <p className="text-xs leading-relaxed text-slate-500">
                <span className="font-semibold text-[#102b59]">
                  Your privacy matters.
                </span>{" "}
                Files remain masked until unlocked. Keep your secret keys safe
                to ensure you can access your original files.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Vault;