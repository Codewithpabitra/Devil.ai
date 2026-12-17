
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  UploadCloud,
  FileVideo,
  FileImage,
  FileText,
  CheckCircle2,
  Circle,
  LoaderCircle,
  LockKeyhole,
  ShieldCheck,
  ScanLine,
  ScanFace,
  Fingerprint,
  ArrowRight,
  ArrowLeft,
  FileCheck2,
} from "lucide-react";

const categories = [
  { id: "deepfakes", label: "Deepfakes" },
  { id: "evidence", label: "Doctored Evidence" },
  { id: "faces", label: "Stolen Faces" },
  { id: "encryption", label: "Encryption & Decryption" },
];

const workflowSteps = {
  deepfakes: [
    "Upload media",
    "Extract video frames",
    "Analyze manipulation signals",
    "Generate authenticity report",
  ],
  evidence: [
    "Upload evidence",
    "Inspect file metadata",
    "Examine image integrity",
    "Prepare examination report",
  ],
  faces: [
    "Upload image",
    "Analyze facial features",
    "Review identity signals",
    "Complete assessment",
  ],
  encryption: [
    "Select your file",
    "Initialize encryption",
    "Process file securely",
    "Prepare protected output",
  ],
};


function FilePicker({ file, setFile, accept = "*" }) {
  return (
    <label className="cursor-pointer shrink-0">
      <input
        type="file"
        accept={accept}
        className="hidden"
        onChange={(e) => {
          const selected = e.target.files?.[0];
          if (selected) setFile(selected);
        }}
      />

      <span className="text-[10px] sm:text-xs font-medium px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg bg-linear-to-b from-[#4f8cff] to-blue-600 text-white hover:from-[#4f8cff] hover:to-blue-500 transition-colors duration-300 inline-flex items-center gap-1.5 sm:gap-2">
        <UploadCloud size={12} className="sm:w-[14px] sm:h-[14px]" />
        {file ? "Change file" : "Browse"}
      </span>
    </label>
  );
}


function MacWindow({ children }) {
  return (
    <div className="w-full max-w-5xl mx-auto rounded-xl  overflow-hidden bg-[#edf3ff] p-2 ">

      <div className="bg-white rounded-lg">
        <div className="h-9 sm:h-12 px-3 sm:px-5 flex items-center justify-between bg-[#f7f9fd] border-b border-[#e5ebf5] rounded-lg">

          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-red-500" />
            <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-yellow-400" />
            <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-green-500" />
          </div>

          <span className="text-[9px] sm:text-[11px] text-slate-400 font-mono">
            devil.ai / workspace
          </span>

          <div className="flex items-center gap-1 sm:gap-1.5 text-[#3f3f41] font-semibold">
            <ShieldCheck size={12} />
            <span className="text-[9px] sm:text-[10px]">Protected</span>
          </div>

        </div>

        {children}
      </div>
    </div>
  );
}



function ProgressSteps({ steps, progress }) {
  return (
    <div className="space-y-3 sm:space-y-4">

      {steps.map((step, index) => {
        const completed = index < progress;
        const current = index === progress && progress < 4;

        return (
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.07 }}
            className="flex items-center gap-2 sm:gap-3"
          >

            {completed ? (
              <CheckCircle2 size={14} className="sm:w-[17px] sm:h-[17px] text-[#4f8cff] shrink-0" />
            ) : current ? (
              <LoaderCircle size={14} className="sm:w-[17px] sm:h-[17px] text-[#143e9c] animate-spin shrink-0" />
            ) : (
              <Circle size={14} className="sm:w-[17px] sm:h-[17px] text-slate-300 shrink-0" />
            )}

            <span
              className={`text-[11px] sm:text-sm ${completed
                ? "text-slate-400 line-through"
                : current
                  ? "text-[#143e9c] font-semibold"
                  : "text-slate-400"
                }`}
            >
              {step}
            </span>

            {current && (
              <span className="ml-auto text-[9px] sm:text-[10px] text-[#4f8cff] shrink-0">
                {Math.round(((progress + 1) / 4) * 100)}%
              </span>
            )}

          </motion.div>
        );
      })}

      <div className="pt-3 sm:pt-4 border-t border-[#e5ebf5]">

        <div className="flex justify-between text-[9px] sm:text-[10px] text-slate-400 mb-2">
          <span>Overall progress</span>
          <span>{progress * 25}%</span>
        </div>

        <div className="h-1 sm:h-1.5 rounded-full bg-[#eaf0fc] overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-[#4f8cff]"
            animate={{ width: `${progress * 25}%` }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          />
        </div>

      </div>
    </div>
  );
}


function ScanVisual({ icon: Icon, label, sublabel }) {
  return (
    <div className="relative h-44 sm:h-64 md:h-72 rounded-xl overflow-hidden bg-linear-to-br from-[#eaf1ff] to-[#d6e4fc] flex items-center justify-center">

      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(#4f8cff 1px, transparent 1px),
            linear-gradient(90deg, #4f8cff 1px, transparent 1px)
          `,
          backgroundSize: "24px 24px",
        }}
      />

      <motion.div
        animate={{
          scale: [1, 1.04, 1],
          opacity: [0.8, 1, 0.8],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative z-10 w-20 h-20 sm:w-32 sm:h-32 rounded-2xl sm:rounded-3xl bg-white/70 border border-white shadow-[0_10px_40px_rgba(79,140,255,0.12)] flex items-center justify-center"
      >
        <Icon
          className="w-9 h-9 sm:w-16 sm:h-16 text-[#4f8cff]"
          strokeWidth={1.15}
        />
      </motion.div>

      <motion.div
        className="absolute inset-x-0 h-[2px] bg-[#4f8cff] shadow-[0_0_16px_3px_rgba(79,140,255,0.45)]"
        animate={{ top: ["0%", "100%", "0%"] }}
        transition={{
          duration: 3.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 flex items-center gap-1.5 sm:gap-2 text-[#143e9c] text-[8px] sm:text-[10px] tracking-widest">
        <ScanLine size={12} className="sm:w-[14px] sm:h-[14px]" />
        {label}
      </div>

      <span className="absolute bottom-2.5 right-2.5 sm:bottom-3 sm:right-3 text-[8px] sm:text-[10px] text-[#143e9c]">
        {sublabel}
      </span>

    </div>
  );
}


// --------------------------------------------------
// 01. DEEPFAKES
// --------------------------------------------------

function DeepfakeView({ progress, file, setFile }) {
  return (
    <div className="grid md:grid-cols-[1.4fr_0.8fr] gap-7 items-center">

      <div>

        <ScanVisual
          icon={ScanFace}
          label="FRAME ANALYSIS"
          sublabel="LIVE PREVIEW"
        />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-4">

          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-[#edf3ff] flex items-center justify-center shrink-0">
              <FileVideo size={17} className="text-[#143e9c]" />
            </div>

            <div className="min-w-0">
              <p className="text-xs font-semibold text-slate-700 truncate">
                {file?.name || "suspicious_video.mp4"}
              </p>
              <p className="text-[10px] text-slate-400">
                {file
                  ? `${(file.size / 1024 / 1024).toFixed(2)} MB`
                  : "MOV · 24.8 MB"}
              </p>
            </div>
          </div>

          <FilePicker
            file={file}
            setFile={setFile}
            accept="video/*"
          />

        </div>
      </div>

      <div className="p-5 rounded-xl bg-[#f8faff] border border-[#e2eaf7]">

        <div className="mb-6">
          <p className="text-sm font-semibold text-[#143e9c]">
            Video examination
          </p>
          <p className="text-[11px] text-slate-400 mt-1">
            Authenticity analysis workflow
          </p>
        </div>

        <ProgressSteps
          steps={workflowSteps.deepfakes}
          progress={progress}
        />

      </div>
    </div>
  );
}

// --------------------------------------------------
// 02. DOCTORED EVIDENCE
// --------------------------------------------------

function EvidenceView({ progress, file, setFile }) {
  return (
    <div className="grid md:grid-cols-2 gap-8 items-center">

      <div className="relative rounded-xl bg-[#edf3ff] border border-[#dce7fa] p-5 sm:p-8">

        <div className="relative bg-white rounded-lg shadow-sm border border-[#e5ebf5] aspect-[4/3] p-6 overflow-hidden">

          <div className="w-1/3 h-2 bg-[#dce7fa] rounded mb-5" />

          <div className="space-y-2">
            <div className="h-1.5 bg-slate-100 rounded w-full" />
            <div className="h-1.5 bg-slate-100 rounded w-4/5" />
            <div className="h-1.5 bg-slate-100 rounded w-5/6" />
          </div>

          <div className="mt-5 h-16 bg-[#eaf0fc] rounded relative">
            <div className="absolute inset-3 border border-[#85a6ef] rounded" />
          </div>

          <div className="mt-5 space-y-2">
            <div className="h-1.5 bg-slate-100 rounded w-full" />
            <div className="h-1.5 bg-slate-100 rounded w-3/4" />
            <div className="h-1.5 bg-slate-100 rounded w-5/6" />
          </div>

          <motion.div
            className="absolute border-2 border-[#4f8cff] bg-blue-400/10 rounded"
            style={{ width: "28%", height: "23%" }}
            animate={{
              left: ["10%", "55%", "10%"],
              top: ["25%", "55%", "25%"],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

        </div>

        <p className="text-center text-[10px] text-[#143e9c] tracking-widest mt-4">
          FORENSIC INSPECTION
        </p>

      </div>

      <div>

        <p className="text-xl font-semibold text-[#143e9c]">
          Examine every detail.
        </p>

        <p className="text-xs text-slate-400 mt-2 mb-7">
          Evidence integrity inspection
        </p>

        <ProgressSteps
          steps={workflowSteps.evidence}
          progress={progress}
        />

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3">

          <div className="flex items-center gap-2 min-w-0">
            <FileImage size={16} className="text-[#4f8cff] shrink-0" />
            <span className="text-xs text-slate-500 truncate">
              {file?.name || "evidence_image.jpg"}
            </span>
          </div>

          <FilePicker
            file={file}
            setFile={setFile}
            accept="image/*"
          />

        </div>

      </div>
    </div>
  );
}

// --------------------------------------------------
// 03. STOLEN FACES
// --------------------------------------------------

function StolenFacesView({ progress, file, setFile }) {
  return (
    <div className="grid md:grid-cols-2 gap-8 items-center">

      <ScanVisual
        icon={Fingerprint}
        label="IDENTITY SCAN"
        sublabel="FACE ANALYSIS"
      />

      <div>

        <p className="text-xl font-semibold text-[#143e9c]">
          Protect digital identity.
        </p>

        <p className="text-xs text-slate-400 mt-2 mb-7">
          Facial identity assessment workflow
        </p>

        <ProgressSteps
          steps={workflowSteps.faces}
          progress={progress}
        />

        <div className="mt-6 flex items-center justify-between gap-3">

          <div className="flex items-center gap-2 min-w-0">
            <FileImage size={16} className="text-[#4f8cff] shrink-0" />
            <span className="text-xs text-slate-500 truncate">
              {file?.name || "identity_sample.jpg"}
            </span>
          </div>

          <FilePicker
            file={file}
            setFile={setFile}
            accept="image/*"
          />

        </div>

      </div>
    </div>
  );
}

// --------------------------------------------------
// 04. ENCRYPTION & DECRYPTION
// --------------------------------------------------

function EncryptionView({
  progress,
  file,
  setFile,
  mode,
  setMode,
}) {
  const encrypting = mode === "encrypt";

  return (
    <div className="max-w-3xl mx-auto">

      {/* Animated segmented control */}

      <div className="flex justify-center mb-8">

        <div className="inline-flex gap-1 rounded-lg p-1 bg-[#edf3ff]">

          {[
            { id: "encrypt", label: "Encrypt" },
            { id: "decrypt", label: "Decrypt" },
          ].map((item) => (

            <button
              key={item.id}
              onClick={() => setMode(item.id)}
              className={`relative px-5 py-2 rounded-md text-xs font-medium transition-colors duration-300 ${mode === item.id
                ? "text-white"
                : "text-slate-500 hover:text-[#143e9c]"
                }`}
            >
              {mode === item.id && (
                <motion.span
                  layoutId="encryption-tab"
                  className="absolute inset-0 rounded-md bg-linear-to-b from-[#4f8cff] to-blue-600 shadow-sm"
                  transition={{
                    type: "spring",
                    stiffness: 380,
                    damping: 30,
                  }}
                />
              )}

              <span className="relative z-10">
                {item.label}
              </span>

            </button>
          ))}

        </div>
      </div>

      {/* File transformation */}

      <div className="grid grid-cols-[1fr_auto_1fr] gap-3 sm:gap-7 items-center">

        <motion.div
          key={`source-${mode}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl border border-[#dce7fa] bg-[#f8faff] p-4 sm:p-7 text-center"
        >
          <FileText
            size={30}
            className="mx-auto text-[#4f8cff] mb-4"
          />

          <p className="text-xs font-semibold text-[#143e9c]">
            {encrypting ? "Original file" : "Encrypted file"}
          </p>

          <p className="text-[10px] text-slate-400 mt-2 truncate">
            {file?.name || (encrypting ? "document.pdf" : "document.enc")}
          </p>
        </motion.div>

        <motion.div
          animate={{ x: [0, 5, 0] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {encrypting ? (
            <ArrowRight size={23} className="text-[#4f8cff]" />
          ) : (
            <ArrowLeft size={23} className="text-[#4f8cff]" />
          )}
        </motion.div>

        <motion.div
          key={`output-${mode}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl border border-[#b8c9e5] bg-[#edf3ff] p-4 sm:p-7 text-center"
        >
          {encrypting ? (
            <LockKeyhole
              size={30}
              className="mx-auto text-[#143e9c] mb-4"
            />
          ) : (
            <FileCheck2
              size={30}
              className="mx-auto text-[#143e9c] mb-4"
            />
          )}

          <p className="text-xs font-semibold text-[#143e9c]">
            {encrypting ? "Protected file" : "Decrypted file"}
          </p>

          <p className="text-[10px] text-slate-400 mt-2">
            {encrypting ? "document.enc" : "document.pdf"}
          </p>
        </motion.div>

      </div>

      {/* Upload and progress */}

      <div className="mt-8 grid sm:grid-cols-2 gap-7 items-center">

        <div>

          <p className="text-sm font-semibold text-[#143e9c] mb-2">
            {encrypting ? "Secure your files." : "Restore your files."}
          </p>

          <p className="text-xs text-slate-400 mb-4">
            {encrypting
              ? "Keep your files protected."
              : "Recover your original files securely."}
          </p>

          <div className="flex flex-wrap items-center gap-3">

            <FilePicker
              file={file}
              setFile={setFile}
            />

            <span className="text-[10px] text-slate-400 truncate max-w-40">
              {file ? file.name : "No file selected"}
            </span>

          </div>

        </div>

        <div className="p-4 rounded-xl border border-[#e2eaf7] bg-[#f8faff]">

          <div className="flex items-center gap-2 mb-4">
            <LockKeyhole size={15} className="text-[#4f8cff]" />

            <p className="text-xs font-semibold text-[#143e9c]">
              {encrypting ? "Encryption process" : "Decryption process"}
            </p>
          </div>

          <ProgressSteps
            steps={
              encrypting
                ? workflowSteps.encryption
                : [
                  "Select encrypted file",
                  "Initialize decryption",
                  "Process encrypted data",
                  "Prepare original output",
                ]
            }
            progress={progress}
          />

        </div>

      </div>
    </div>
  );
}

export default function ThreatShowcase() {

  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);

  const [file, setFile] = useState(null);
  const [mode, setMode] = useState("encrypt");

  // Automatically cycle through showcase categories
  useEffect(() => {
    const interval = setInterval(() => {
      setActive((current) => (current + 1) % categories.length);
    }, 8000);

    return () => clearInterval(interval);
  }, [active]);

  // Automatic workflow animation
  useEffect(() => {
    setProgress(0);
    let currentStep = 0;
    const interval = setInterval(() => {
      currentStep += 1;
      setProgress(Math.min(currentStep, 4));

      if (currentStep >= 4) {
        clearInterval(interval);
      }
    }, 1600);

    return () => clearInterval(interval);
  }, [active, mode]);


  // Reset file on category change
  useEffect(() => {
    setFile(null);
  }, [active]);

  const renderView = () => {

    switch (active) {

      case 0:
        return (
          <DeepfakeView
            progress={progress}
            file={file}
            setFile={setFile}
          />
        );

      case 1:
        return (
          <EvidenceView
            progress={progress}
            file={file}
            setFile={setFile}
          />
        );

      case 2:
        return (
          <StolenFacesView
            progress={progress}
            file={file}
            setFile={setFile}
          />
        );

      case 3:
        return (
          <EncryptionView
            progress={progress}
            file={file}
            setFile={setFile}
            mode={mode}
            setMode={setMode}
          />
        );

      default:
        return null;
    }
  };

  return (
    <section
      id="features"
      className="relative bg-white px-5 py-10 overflow-hidden"
    >
      <div className="relative max-w-6xl mx-auto">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#27272a]">
            See it before you believe it.
          </h2>

          <p className="text-sm sm:text-base text-slate-500 mt-4">
            The deepfakes, the doctored evidence, the stolen faces.
          </p>

        </motion.div>

        {/* Category tabs - smooth sliding active background */}

        <div className="flex justify-center mb-7">

          <div className="inline-flex flex-wrap justify-center gap-1 rounded-xl p-1.5 bg-[#edf3ff]">

            {categories.map((item, index) => (

              <button
                key={item.id}
                onClick={() => setActive(index)}
                className={`relative px-3 sm:px-5 py-2.5 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer duration-300 ${active === index
                  ? "text-white"
                  : "text-slate-500 hover:text-slate-600"
                  }`}
              >

                {active === index && (
                  <motion.span
                    layoutId="category-tab"
                    className="absolute inset-0 rounded-lg bg-linear-to-b from-[#4f8cff] to-blue-600 shadow-sm"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 30,
                    }}
                  />
                )}

                <span className="relative z-10 whitespace-nowrap">
                  {item.label}
                </span>

              </button>

            ))}

          </div>
        </div>

        {/* Mac window */}

        <MacWindow>

          <AnimatePresence mode="wait" initial={false}>

            <motion.div
              key={active}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="p-3.5 sm:p-8 lg:p-10 min-h-75 sm:min-h-87.5"
            >
              {renderView()}
            </motion.div>

          </AnimatePresence>

        </MacWindow>

      </div>

    </section>
  );
}