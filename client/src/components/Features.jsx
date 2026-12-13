
import { motion } from "motion/react";
import {
    ShieldCheck,
    LockKeyhole,
    Fingerprint,
    History,
    ArrowUpRight,
    ScanFace,
    FileCheck2,
    Activity,
    ScanLine,
    Image,
    Check,
    FileImage,
} from "lucide-react";

const features = [
    {
        id: "detection",
        className: "md:col-span-7 md:row-span-2",
        label: "AI DETECTION",
        title: "See through the fake.",
        description:
            "Detect manipulated images and deepfakes with AI-powered authenticity analysis.",
        icon: ScanFace,
        visual: "detection",
    },
    {
        id: "encryption",
        className: "md:col-span-5",
        label: "FILE SECURITY",
        title: "Your files. Your keys.",
        description: "Keep sensitive files private with secure encryption.",
        icon: LockKeyhole,
        visual: "encryption",
    },
    {
        id: "fingerprint",
        className: "md:col-span-5",
        label: "INTEGRITY CHECK",
        title: "Every detail matters.",
        description: "Identify unauthorized changes with unique file fingerprints.",
        icon: Fingerprint,
        visual: "fingerprint",
    },
    {
        id: "history",
        className: "md:col-span-5",
        label: "SCAN HISTORY",
        title: "Nothing gets lost.",
        description: "Your scans, organized and ready whenever you need them.",
        icon: History,
        visual: "history",
    },
    {
        id: "verification",
        className: "md:col-span-7",
        label: "DIGITAL EVIDENCE",
        title: "Proof you can trace.",
        description: "Keep your files and their integrity checks in one place.",
        icon: FileCheck2,
        visual: "verification",
    },
];


function Visual({ type }) {


    if (type === "detection") {
        return (
            <div className="relative mt-5 flex min-h-36 flex-1 items-center justify-center overflow-hidden rounded-xl bg-[radial-gradient(ellipse_at_center,#e1edff_0%,#f3f7ff_48%,#fafcff_100%)] sm:min-h-40">
                {/* Soft ambient light */}
                <div className="absolute -left-8 top-0 h-28 w-28 rounded-full bg-blue-200/30 blur-3xl" />
                <div className="absolute -right-8 bottom-0 h-28 w-28 rounded-full bg-indigo-200/30 blur-3xl" />

                {/* Face analysis illustration */}
                <div className="relative flex h-24 w-24 items-center justify-center rounded-[28px] bg-white/65 text-[#477de0] shadow-[0_12px_35px_rgba(65,110,190,0.10)] backdrop-blur-sm sm:h-28 sm:w-28">
                    <ScanFace size={66} strokeWidth={1.1} />

                    {/* Detection points */}
                    <span className="absolute left-[27%] top-[35%] h-1.5 w-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_#4f8cff]" />
                    <span className="absolute right-[27%] top-[35%] h-1.5 w-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_#4f8cff]" />
                    <span className="absolute bottom-[28%] left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-blue-500 shadow-[0_0_8px_#4f8cff]" />
                </div>

                {/* Analysis status */}
                <div className="absolute bottom-3 left-3 flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                    <span className="text-[9px] font-medium tracking-wider text-[#6b7f9e]">
                        FACE AUTHENTICITY
                    </span>
                </div>

                <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-white/75 px-2 py-1 text-[9px] font-medium text-[#477de0]">
                    <Activity size={11} />
                    AI ANALYSIS
                </div>
            </div>
        );
    }



    if (type === "encryption") {
        return (
            <div className="relative mt-4 flex items-center gap-2.5 rounded-lg border border-[#e3ebf8] bg-[#f4f7ff] p-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#477de0] shadow-sm">
                    <LockKeyhole size={15} />
                </div>
                <div className="min-w-0 flex-1">
                    <p className="truncate text-[11px] font-semibold text-[#143e9c]">
                        private_file.enc
                    </p>
                    <p className="mt-0.5 text-[9px] text-slate-400">Encrypted file</p>
                </div>
                <ShieldCheck size={15} className="text-[#477de0]" />
            </div>
        );
    }

    if (type === "fingerprint") {
        return (
            <div className="mt-4 flex items-center gap-2.5 rounded-lg border border-[#e3ebf8] bg-[#f4f7ff] p-2.5">
                <Fingerprint size={25} strokeWidth={1.4} className="shrink-0 text-[#477de0]" />
                <div className="min-w-0 flex-1">
                    <p className="text-[9px] font-semibold tracking-wider text-[#8295b2]">
                        SHA-256 HASH
                    </p>
                    <p className="mt-1 truncate font-mono text-[10px] text-[#315c9f]">
                        8f2a91c7...c91d4e7b
                    </p>
                </div>
                <FileCheck2 size={14} className="text-blue-500" />
            </div>
        );
    }

    if (type === "history") {
        return (
            <div className="mt-4 space-y-1.5">
                {["image_scan.png", "evidence_04.jpg"].map((file) => (
                    <div
                        key={file}
                        className="flex items-center gap-2 rounded-lg border border-[#e8eef8] bg-[#f8faff] px-2.5 py-2"
                    >
                        <FileImage size={13} className="shrink-0 text-[#6c93d5]" />
                        <span className="min-w-0 flex-1 truncate text-[10px] text-slate-600">
                            {file}
                        </span>
                        <Check size={12} className="text-blue-500" />
                    </div>
                ))}
            </div>
        );
    }

    return (
        <div className="mt-4 flex items-center gap-2.5 rounded-lg border border-[#e3ebf8] bg-[#f4f7ff] p-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#477de0] shadow-sm">
                <FileCheck2 size={15} />
            </div>
            <div>
                <p className="text-[10px] font-semibold text-[#143e9c]">
                    File integrity verified
                </p>
                <p className="mt-0.5 text-[9px] text-slate-400">
                    Verify · Protect · Preserve
                </p>
            </div>
            <ArrowUpRight size={14} className="ml-auto text-[#477de0]" />
        </div>
    );
}

export default function Features() {
    return (
        <section
            id="features"
            className="bg-[#f7f9fd] px-5 sm:px-6 py-15"
        >
            <div className="mx-auto max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45 }}
                    className="mb-8 flex flex-col justify-between gap-3 sm:mb-10 md:flex-row md:items-end"
                >
                    <div>
                        <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#27272a] sm:text-3xl md:text-4xl">
                            Trust what you see.
                            <span className="block text-[#7898d5]">
                                Protect what matters.
                            </span>
                        </h2>
                    </div>
                    <p className="max-w-[260px] text-xs leading-5 text-slate-500">
                        Detect deception, secure files and preserve digital evidence.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
                    {features.map((feature, index) => {
                        const Icon = feature.icon;

                        return (
                            <motion.article
                                key={feature.id}
                                initial={{ opacity: 0, y: 14 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.15 }}
                                transition={{ duration: 0.4, delay: index * 0.06 }}
                                whileHover={{ y: -2 }}
                                className={`group relative flex flex-col overflow-hidden rounded-xl bg-white p-4 transition-all duration-300 hover:shadow-[0_10px_28px_rgba(48,93,160,0.07)] sm:p-5 ${feature.className}`}

                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-1.5 text-[#8295b2]">
                                        <Icon size={12} strokeWidth={1.8} />
                                        <span className="text-[9px] font-semibold tracking-[0.14em]">
                                            {feature.label}
                                        </span>
                                    </div>
                                    <ArrowUpRight
                                        size={14}
                                        className="text-[#b3c2d9] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#4f8cff]"
                                    />
                                </div>

                                <div className="mt-4">
                                    <h3 className="text-base font-semibold tracking-tight text-[#143e9c] sm:text-lg">
                                        {feature.title}
                                    </h3>
                                    <p className="mt-1.5 max-w-sm text-xs leading-[1.65] text-slate-500">
                                        {feature.description}
                                    </p>
                                </div>

                                <Visual type={feature.visual} />
                            </motion.article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

