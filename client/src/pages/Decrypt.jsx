import { useState } from "react";
import Navbar from "../components/Navbar";
import api from "../api/axios";
import {
  UnlockKeyhole,
  UploadCloud,
  File,
  ShieldCheck,
  KeyRound,
  AlertCircle,
  ArrowRight,
  FileCheck2,
  LockKeyhole,
} from "lucide-react";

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
    <div className="flex min-h-screen bg-[#f7f9fd]">
      <Navbar />

      <main className="min-w-0 flex-1 px-5 py-10 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-5xl">

          {/* Header */}
          <div className="mb-9">
            <div className="mb-2 flex items-center gap-2 text-[#3978dc]">
              <UnlockKeyhole size={17} />
              <span className="text-xs font-semibold uppercase tracking-wider">
                File Security
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#102b59]">
              Decrypt File
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-500">
              Restore your encrypted files using the original secret key.
              Upload an encrypted image or an .enc file to get started.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-6 items-start">

            {/* Decryption form */}
            <div className="rounded-2xl border border-[#e2eaf7] bg-white p-5 sm:p-7 shadow-sm shadow-blue-950/2">

              <div className="mb-7 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf3ff] text-[#3978dc]">
                  <UnlockKeyhole size={21} />
                </div>

                <div>
                  <h2 className="font-bold text-[#102b59]">
                    Decryption workspace
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-400">
                    Upload your encrypted file and unlock it.
                  </p>
                </div>
              </div>

              {/* File selection */}
              <div className="mb-6">
                <label className="mb-2 block text-sm font-semibold text-[#102b59]">
                  Select encrypted file
                </label>

                <label className="group flex min-h-40 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#dce5f2] bg-[#fbfcff] px-4 py-7 text-center transition-all hover:border-[#8bb1ed] hover:bg-[#f5f8ff]">
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#edf3ff] text-[#3978dc] transition-transform group-hover:scale-105">
                    <UploadCloud size={23} />
                  </div>

                  <span className="text-sm font-semibold text-[#102b59]">
                    Click to browse files
                  </span>

                  <span className="mt-1 text-xs text-slate-400">
                    Supports encrypted PNG and .enc files
                  </span>

                  <input
                    type="file"
                    onChange={(e) => setFile(e.target.files[0])}
                    className="hidden"
                  />
                </label>

                {file && (
                  <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-[#dce8fa] bg-[#f5f8ff] p-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#3978dc]">
                        <File size={18} />
                      </div>

                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[#102b59]">
                          {file.name}
                        </p>
                        <p className="text-xs text-slate-400">
                          {(file.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                    </div>

                    <FileCheck2
                      size={18}
                      className="shrink-0 text-[#3978dc]"
                    />
                  </div>
                )}
              </div>

              {/* Secret key */}
              <div className="mb-6">
                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#102b59]">
                  <KeyRound size={15} className="text-[#3978dc]" />
                  Secret Key
                </label>

                <input
                  type="password"
                  value={secretKey}
                  onChange={(e) => setSecretKey(e.target.value)}
                  placeholder="Enter your secret key"
                  className="w-full rounded-xl border border-[#dce5f2] bg-[#fbfcff] px-4 py-3 text-sm text-[#102b59] outline-none transition placeholder:text-slate-400 focus:border-[#6b9bea] focus:bg-white focus:ring-3 focus:ring-blue-100"
                />

                <p className="mt-2 text-xs text-slate-400">
                  Enter the same secret key that was used during encryption.
                </p>
              </div>

              {/* Error message */}
              {error && (
                <div className="mb-5 flex items-center gap-2 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
                  <AlertCircle size={17} className="shrink-0" />
                  {error}
                </div>
              )}

              {/* Decrypt button */}
              <button
                onClick={handleDecrypt}
                disabled={loading}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-linear-to-b from-[#4f8cff] to-blue-600 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-500/20 transition-all hover:from-[#4f8cff] hover:to-blue-500 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    Decrypting...
                  </>
                ) : (
                  <>
                    <UnlockKeyhole size={17} />
                    Decrypt File
                    <ArrowRight size={16} />
                  </>
                )}
              </button>
            </div>

            {/* Information panel */}
            <div className="space-y-4">

              <div className="rounded-2xl border border-[#dce8fa] bg-linear-to-br from-[#edf4ff] to-white p-5">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#3978dc] shadow-sm">
                  <ShieldCheck size={23} />
                </div>

                <h3 className="font-bold text-[#102b59]">
                  Restore your files
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  Recover your original files using the correct encryption key.
                </p>
              </div>

              <div className="rounded-2xl border border-[#e2eaf7] bg-white p-5">
                <h3 className="mb-4 text-sm font-bold text-[#102b59]">
                  How it works
                </h3>

                <div className="space-y-4">
                  <div className="flex gap-3">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#edf3ff] text-xs font-bold text-[#3978dc]">
                      01
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#102b59]">
                        Upload encrypted file
                      </p>
                      <p className="mt-0.5 text-xs text-slate-400">
                        Choose your encrypted PNG or .enc file.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#edf3ff] text-xs font-bold text-[#3978dc]">
                      02
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#102b59]">
                        Enter secret key
                      </p>
                      <p className="mt-0.5 text-xs text-slate-400">
                        Use the original encryption key.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#edf3ff] text-xs font-bold text-[#3978dc]">
                      03
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#102b59]">
                        Download original
                      </p>
                      <p className="mt-0.5 text-xs text-slate-400">
                        Your decrypted file downloads automatically.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Security reminder */}
              <div className="flex items-start gap-3 rounded-xl border border-[#e2eaf7] bg-white p-4">
                <LockKeyhole
                  size={18}
                  className="mt-0.5 shrink-0 text-[#3978dc]"
                />
                <p className="text-xs leading-relaxed text-slate-500">
                  <span className="font-semibold text-[#102b59]">
                    Security tip:
                  </span>{" "}
                  Make sure you use the exact secret key used to encrypt the file.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Decrypt;