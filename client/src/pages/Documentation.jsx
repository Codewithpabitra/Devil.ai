import { useMemo, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
    Search,
    Menu,
    X,
    ChevronRight,
    ChevronLeft,
    BookOpen,
    Code2,
    ShieldCheck,
    FileText,
    ArrowRight,
    ExternalLink,
} from "lucide-react";

const userNavigation = [
    {
        title: "Getting Started",
        items: [
            { label: "Introduction", id: "introduction" },
            { label: "Your Dashboard", id: "dashboard" },
            { label: "Getting Started", id: "getting-started" },
        ],
    },
    {
        title: "Media Analysis",
        items: [
            { label: "Deepfake Detection", id: "deepfake" },
            { label: "Evidence Analysis", id: "evidence" },
            { label: "Face Protection", id: "faces" },
            { label: "Understanding Results", id: "results" },
        ],
    },
    {
        title: "File Security",
        items: [
            { label: "File Encryption", id: "encryption" },
            { label: "File Decryption", id: "decryption" },
            { label: "Secure Vault", id: "vault" },
        ],
    },
    {
        title: "Help",
        items: [
            { label: "Troubleshooting", id: "troubleshooting" },
            { label: "FAQ", id: "faq" },
        ],
    },
];

const developerNavigation = [
    {
        title: "Overview",
        items: [
            { label: "Introduction", id: "introduction" },
            { label: "Architecture", id: "architecture" },
            { label: "Prerequisites", id: "prerequisites" },
        ],
    },
    {
        title: "Development",
        items: [
            { label: "Installation", id: "installation" },
            { label: "Configuration", id: "configuration" },
            { label: "Project Structure", id: "structure" },
        ],
    },
    {
        title: "API Reference",
        items: [
            { label: "API Overview", id: "api-overview" },
            { label: "Authentication", id: "authentication" },
            { label: "Analysis API", id: "analysis-api" },
            { label: "Encryption API", id: "encryption-api" },
            { label: "Vault API", id: "vault-api" },
            { label: "Error Handling", id: "errors" },
        ],
    },
    {
        title: "Security",
        items: [
            { label: "Security Guidelines", id: "security" },
        ],
    },
];

const allItems = (navigation) =>
    navigation.flatMap((group) => group.items);

function DocsLayout({
    type,
    title,
    description,
    navigation,
    children,
}) {
    const [search, setSearch] = useState("");
    const [mobileOpen, setMobileOpen] = useState(false);
    const location = useLocation();

    const isDeveloper = type === "developer";
    const Icon = isDeveloper ? Code2 : BookOpen;

    const filteredNavigation = useMemo(() => {
        if (!search.trim()) return navigation;

        return navigation
            .map((group) => ({
                ...group,
                items: group.items.filter((item) =>
                    item.label.toLowerCase().includes(search.toLowerCase())
                ),
            }))
            .filter((group) => group.items.length > 0);
    }, [navigation, search]);

    const sections = allItems(navigation);

    const scrollToSection = (id) => {
        document.getElementById(id)?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
        setMobileOpen(false);
    };

    return (
        <div className="min-h-screen bg-white text-[#102b59]">
            {/* Top navigation */}
            <header className="sticky top-0 z-40 h-16 border-b border-[#e5ebf5] bg-white/95 backdrop-blur-xl">
                <div className="mx-auto flex h-full max-w-[1600px] items-center justify-between px-5 sm:px-8">
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setMobileOpen(!mobileOpen)}
                            className="rounded-lg p-2 text-slate-500 hover:bg-[#edf3ff] md:hidden"
                            aria-label="Toggle documentation menu"
                        >
                            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
                        </button>

                        <Link to="/" className="flex items-center gap-2.5">
                            <img
                                src="/favicon.png"
                                alt="Devil.ai"
                                className="h-8 w-8 rounded-lg"
                            />
                            <span className="text-lg font-bold tracking-tight">
                                Devil<span className="text-[#3978dc]">.ai</span>
                            </span>
                        </Link>

                        <div className="mx-2 hidden h-6 w-px bg-[#e5ebf5] sm:block" />

                        <div className="hidden items-center gap-2 text-sm sm:flex">
                            <Link
                                to="/docs"
                                className="text-slate-400 transition hover:text-[#3978dc]"
                            >
                                Docs
                            </Link>
                            <ChevronRight size={14} className="text-slate-300" />
                            <span className="font-semibold text-[#102b59]">
                                {isDeveloper ? "Developers" : "End Users"}
                            </span>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <Link
                            to="/docs"
                            className="hidden text-sm text-slate-500 hover:text-[#3978dc] sm:block"
                        >
                            All documentation
                        </Link>
                        <Link
                            to="/dashboard"
                            className="rounded-lg bg-linear-to-b from-[#4f8cff] to-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:shadow-md"
                        >
                            Open Dashboard
                        </Link>
                    </div>
                </div>
            </header>

            <div className="mx-auto flex max-w-[1600px]">
                {/* Mobile backdrop */}
                {mobileOpen && (
                    <button
                        aria-label="Close navigation"
                        onClick={() => setMobileOpen(false)}
                        className="fixed inset-0 z-40 bg-[#07152d]/30 md:hidden"
                    />
                )}

                {/* Sidebar */}
                <aside
                    className={`fixed bottom-0 left-0 top-16 z-50 w-72.5 overflow-y-auto border-r border-[#e5ebf5] bg-white px-5 py-7 transition-transform md:sticky md:top-16 md:z-10 md:h-[calc(100vh-64px)] md:translate-x-0 ${mobileOpen ? "translate-x-0" : "-translate-x-full"
                        }`}
                >
                    <div className="mb-7">
                        <div className="mb-4 flex items-center gap-2">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#edf3ff] text-[#3978dc]">
                                <Icon size={17} />
                            </div>
                            <span className="text-sm font-bold">
                                {isDeveloper ? "Developer Docs" : "User Guide"}
                            </span>
                        </div>

                        <div className="relative">
                            <Search
                                size={15}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                            />
                            <input
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search documentation..."
                                className="w-full rounded-xl border border-[#e2eaf7] bg-[#f8faff] py-2.5 pl-9 pr-3 text-xs outline-none transition focus:border-[#6b9bea] focus:ring-2 focus:ring-blue-100"
                            />
                        </div>
                    </div>

                    <nav className="space-y-7">
                        {filteredNavigation.map((group) => (
                            <div key={group.title}>
                                <p className="mb-3 px-2 text-[10px] font-bold uppercase tracking-[0.15em] text-slate-400">
                                    {group.title}
                                </p>

                                <div className="space-y-1">
                                    {group.items.map((item) => (
                                        <button
                                            key={item.id}
                                            onClick={() => scrollToSection(item.id)}
                                            className="w-full rounded-lg px-3 py-2 text-left text-[13px] text-slate-500 transition hover:bg-[#edf3ff] hover:text-[#245db5] cursor-pointer"
                                        >
                                            {item.label}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ))}

                        {filteredNavigation.length === 0 && (
                            <p className="px-2 text-xs text-slate-400">
                                No matching documentation found.
                            </p>
                        )}
                    </nav>

                    <div className="mt-10 border-t border-[#e5ebf5] pt-5">
                        <p className="mb-3 px-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                            Switch documentation
                        </p>

                        <Link
                            to={isDeveloper ? "/docs/user" : "/docs/developer"}
                            className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-slate-500 transition hover:bg-[#edf3ff] hover:text-[#3978dc]"
                        >
                            {isDeveloper ? <BookOpen size={16} /> : <Code2 size={16} />}
                            {isDeveloper ? "User Guide" : "Developer Docs"}
                            <ArrowRight size={14} className="ml-auto" />
                        </Link>
                    </div>
                </aside>

                {/* Main content */}
                <main className="min-w-0 flex-1 px-6 py-10 sm:px-10 lg:px-14">
                    <div className="mx-auto max-w-4xl">
                        <div className="mb-10">
                            <div className="mb-4 flex items-center gap-2 text-xs text-slate-400">
                                <Link to="/docs" className="hover:text-[#3978dc]">
                                    Documentation
                                </Link>
                                <ChevronRight size={13} />
                                <span>{isDeveloper ? "Developers" : "End Users"}</span>
                            </div>

                            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#dce7fa] bg-[#f5f8ff] px-3 py-1.5 text-[11px] font-semibold text-[#3978dc]">
                                <Icon size={13} />
                                {isDeveloper ? "DEVELOPER DOCUMENTATION" : "USER DOCUMENTATION"}
                            </div>

                            <h1 className="text-3xl font-bold tracking-tight text-[#102b59] sm:text-4xl">
                                {title}
                            </h1>
                            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-500">
                                {description}
                            </p>
                        </div>

                        <article className="min-w-0">{children}</article>

                        <div className="mt-16 flex flex-col gap-4 border-t border-[#e5ebf5] pt-7 sm:flex-row sm:items-center sm:justify-between">
                            <Link
                                to="/docs"
                                className="text-xs font-medium text-slate-400 hover:text-[#3978dc]"
                            >
                                ← All documentation
                            </Link>

                            <div className="flex gap-4 text-xs">
                                <Link to="/terms" className="text-slate-400 hover:text-[#3978dc]">
                                    Terms
                                </Link>
                                <Link to="/privacy" className="text-slate-400 hover:text-[#3978dc]">
                                    Privacy
                                </Link>
                            </div>
                        </div>
                    </div>
                </main>

                {/* Table of contents */}
                <aside className="sticky top-16 hidden h-[calc(100vh-64px)] w-56 shrink-0 overflow-y-auto px-5 py-12 xl:block">
                    <p className="mb-4 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        On this page
                    </p>
                    <div className="space-y-3">
                        {sections.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => scrollToSection(item.id)}
                                className="block text-left text-xs text-slate-400 transition hover:text-[#3978dc]"
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>
                </aside>
            </div>
        </div>
    );
}

function DocSection({ id, title, children }) {
    return (
        <section id={id} className="mb-14 scroll-mt-28">
            <h2 className="mb-4 border-b border-[#e5ebf5] pb-3 text-xl font-bold text-[#102b59]">
                {title}
            </h2>
            <div className="space-y-4 text-sm leading-7 text-slate-600">
                {children}
            </div>
        </section>
    );
}

function Note({ children }) {
    return (
        <div className="rounded-xl border border-[#dce7fa] bg-[#f5f8ff] p-4 text-sm leading-6 text-[#245db5]">
            {children}
        </div>
    );
}

function CodeExample({ children }) {
    return (
        <pre className="overflow-x-auto rounded-xl border border-[#1e355b] bg-[#10213d] p-5 text-xs leading-6 text-blue-100">
            <code>{children}</code>
        </pre>
    );
}

export function UserDocs() {
    return (
        <DocsLayout
            type="user"
            title="User Guide"
            description="Everything you need to know about using Devil.ai to examine media and protect your files."
            navigation={userNavigation}
        >
            <DocSection id="introduction" title="Introduction">
                <p>
                    Welcome to Devil.ai. This guide explains the application's media
                    analysis and file security features.
                </p>
                <p>
                    Devil.ai provides tools for deepfake analysis, evidence examination,
                    facial identity assessment, and file encryption.
                </p>
            </DocSection>

            <DocSection id="dashboard" title="Your Dashboard">
                <p>
                    Your dashboard provides an overview of your analysis activity and
                    access to the main application features.
                </p>
                <ul className="list-inside list-disc space-y-2">
                    <li>View your previous media analyses.</li>
                    <li>Monitor detected threats.</li>
                    <li>Access your secure vault.</li>
                    <li>Open the upload and file protection tools.</li>
                </ul>
            </DocSection>

            <DocSection id="getting-started" title="Getting Started">
                <ol className="list-inside list-decimal space-y-3">
                    <li>Create your account or sign in.</li>
                    <li>Open your dashboard.</li>
                    <li>Choose the feature you want to use.</li>
                    <li>Upload the relevant file when requested.</li>
                    <li>Review the result or download the output.</li>
                </ol>
            </DocSection>

            <DocSection id="deepfake" title="Deepfake Detection">
                <p>Use the media upload workflow to submit a video for analysis.</p>
                <ol className="list-inside list-decimal space-y-2">
                    <li>Open Upload Media.</li>
                    <li>Select your video.</li>
                    <li>Start the analysis.</li>
                    <li>Wait for processing to finish.</li>
                    <li>Review the prediction and confidence information.</li>
                </ol>
                <Note>
                    An automated prediction is not definitive proof. Always consider
                    independent verification and supporting evidence.
                </Note>
            </DocSection>

            <DocSection id="evidence" title="Evidence Analysis">
                <p>
                    Evidence analysis is intended to help examine image integrity.
                    Upload the relevant image through the application's media workflow
                    and review the available assessment.
                </p>
            </DocSection>

            <DocSection id="faces" title="Face Protection">
                <p>
                    Use the face-related analysis workflow to assess uploaded images
                    for facial identity signals.
                </p>
            </DocSection>

            <DocSection id="results" title="Understanding Results">
                <p>
                    The analysis result page displays the prediction, confidence
                    information, and other available technical details.
                </p>
                <Note>
                    Confidence values should not be interpreted as a guarantee of
                    accuracy.
                </Note>
            </DocSection>

            <DocSection id="encryption" title="File Encryption">
                <ol className="list-inside list-decimal space-y-2">
                    <li>Open the Encrypt page.</li>
                    <li>Select your original file.</li>
                    <li>Enter your secret key.</li>
                    <li>Start encryption.</li>
                    <li>Save the generated encrypted file securely.</li>
                </ol>
            </DocSection>

            <DocSection id="decryption" title="File Decryption">
                <ol className="list-inside list-decimal space-y-2">
                    <li>Open the Decrypt page.</li>
                    <li>Select your encrypted file.</li>
                    <li>Enter the corresponding secret key.</li>
                    <li>Start decryption.</li>
                    <li>Download the recovered file.</li>
                </ol>
                <Note>
                    The correct secret key is required. Keep it somewhere safe.
                </Note>
            </DocSection>

            <DocSection id="vault" title="Secure Vault">
                <p>
                    The Vault page provides access to files saved through the
                    application's vault functionality. Follow the unlock process
                    displayed for each protected file.
                </p>
            </DocSection>

            <DocSection id="troubleshooting" title="Troubleshooting">
                <ul className="list-inside list-disc space-y-2">
                    <li>Check that your selected file is supported.</li>
                    <li>Check your internet connection.</li>
                    <li>Make sure you are signed in.</li>
                    <li>For decryption, verify that your secret key is correct.</li>
                    <li>Retry if a temporary processing error occurs.</li>
                </ul>
            </DocSection>

            <DocSection id="faq" title="FAQ">
                <p className="font-semibold text-[#102b59]">
                    Can automated analysis be wrong?
                </p>
                <p>Yes. Results should be treated as assessments rather than absolute proof.</p>

                <p className="font-semibold text-[#102b59]">
                    What happens if I lose my encryption key?
                </p>
                <p>Do not assume the file can be recovered without the correct key.</p>
            </DocSection>
        </DocsLayout>
    );
}

export function DeveloperDocs() {
    return (
        <DocsLayout
            type="developer"
            title="Developer Documentation"
            description="Technical documentation for understanding and working with the Devil.ai application."
            navigation={developerNavigation}
        >
            <DocSection id="introduction" title="Introduction">
                <p>
                    Welcome to the Devil.ai developer documentation. This section is
                    intended for developers exploring the application architecture,
                    local setup, and backend integration.
                </p>
            </DocSection>

            <DocSection id="architecture" title="Architecture">
                <p>
                    The application has a React frontend and backend services that
                    provide authentication, media analysis, and file security
                    functionality.
                </p>
                <Note>
                    Add the verified service diagram and actual deployment architecture
                    before treating this section as a complete architecture reference.
                </Note>
            </DocSection>

            <DocSection id="prerequisites" title="Prerequisites">
                <ul className="list-inside list-disc space-y-2">
                    <li>Node.js and npm.</li>
                    <li>Git.</li>
                    <li>Python for the ML service, if working on that component.</li>
                    <li>Required environment configuration for each service.</li>
                </ul>
            </DocSection>

            <DocSection id="installation" title="Installation">
                <p>Clone the repository and install the frontend dependencies.</p>
                <CodeExample>
                    {`git clone <repository-url>\ncd <project-directory>\nnpm install\nnpm run dev`}
                </CodeExample>
                <Note>
                    Replace the repository placeholder and commands with the actual
                    project-specific setup instructions.
                </Note>
            </DocSection>

            <DocSection id="configuration" title="Configuration">
                <p>
                    Configure the environment variables required by each service.
                    Keep secrets outside source control.
                </p>
                <CodeExample>
                    {`# Example only\nAPI_BASE_URL=<your-api-url>\nDATABASE_URL=<your-database-url>`}
                </CodeExample>
            </DocSection>

            <DocSection id="structure" title="Project Structure">
                <p>
                    Document the actual frontend, backend, and ML service directories
                    here, including their responsibilities.
                </p>
            </DocSection>

            <DocSection id="api-overview" title="API Overview">
                <p>
                    This section will document the backend API contracts, including
                    routes, request payloads, responses, and authentication.
                </p>
                <Note>
                    The endpoint reference must be generated from the actual backend
                    route definitions. The sections below are placeholders until
                    those contracts are verified.
                </Note>
            </DocSection>

            <DocSection id="authentication" title="Authentication">
                <p>
                    Document the actual authentication mechanism, token lifecycle,
                    protected routes, and expected authorization headers here.
                </p>
            </DocSection>

            <DocSection id="analysis-api" title="Analysis API">
                <p>
                    Add the verified media-analysis endpoint, supported upload formats,
                    request fields, response schema, and error responses here.
                </p>
            </DocSection>

            <DocSection id="encryption-api" title="Encryption API">
                <p>
                    Document the encryption and decryption endpoints, multipart
                    request fields, response headers, and supported file behavior.
                </p>
            </DocSection>

            <DocSection id="vault-api" title="Vault API">
                <p>
                    Document the vault listing, unlock, and deletion endpoints with
                    their verified request and response formats.
                </p>
            </DocSection>

            <DocSection id="errors" title="Error Handling">
                <p>
                    Include the application's actual HTTP status codes, error response
                    schema, validation failures, and retry guidance.
                </p>
            </DocSection>

            <DocSection id="security" title="Security Guidelines">
                <ul className="list-inside list-disc space-y-2">
                    <li>Never commit credentials or secret keys.</li>
                    <li>Validate uploaded files on the server.</li>
                    <li>Use HTTPS in production.</li>
                    <li>Apply appropriate access controls.</li>
                    <li>Review storage and file-retention behavior.</li>
                </ul>
            </DocSection>
        </DocsLayout>
    );
}

const LegalLayout = ({ title, description, children }) => (
    <div className="min-h-screen bg-[#f7f9fd] px-5 py-12 sm:px-8">
        <div className="mx-auto max-w-3xl">
            <Link to="/" className="mb-12 inline-flex items-center gap-2">
                <img src="/favicon.png" alt="Devil.ai" className="h-9 w-9 rounded-lg" />
                <span className="text-xl font-bold text-[#102b59]">
                    Devil<span className="text-[#3978dc]">.ai</span>
                </span>
            </Link>

            <p className="mb-3 text-xs font-bold uppercase tracking-widest text-[#3978dc]">
                Legal
            </p>
            <h1 className="text-3xl font-bold text-[#102b59] sm:text-4xl">{title}</h1>
            <p className="mt-4 text-sm leading-7 text-slate-500">{description}</p>

            <div className="mt-10 rounded-2xl border border-[#e2eaf7] bg-white p-6 leading-7 text-slate-600 sm:p-9">
                {children}
            </div>

            <div className="mt-8 flex gap-5 text-xs text-slate-400">
                <Link to="/terms" className="hover:text-[#3978dc]">Terms</Link>
                <Link to="/privacy" className="hover:text-[#3978dc]">Privacy</Link>
                <Link to="/docs" className="hover:text-[#3978dc]">Documentation</Link>
            </div>
        </div>
    </div>
);


export function Terms() {
    return (
        <LegalLayout
            title="Terms & Conditions"
            description="Please read these terms carefully before using Devil.ai."
        >
            <div className="space-y-8 text-[#526581] leading-7">
                <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
                    <p className="font-semibold text-[#102b59]">
                        Important Notice
                    </p>
                    <p className="mt-1 text-sm">
                        These Terms & Conditions are a draft and require legal review
                        before publication. Replace the provider and contact placeholders
                        before making this page publicly available.
                    </p>
                </div>

                <section>
                    <h2>1. Acceptance of Terms</h2>
                    <p>
                        By accessing or using Devil.ai, you agree to these Terms &
                        Conditions and any applicable policies referenced here.
                        If you do not agree with these terms, you should stop using
                        the service.
                    </p>
                    <p>
                        These terms apply to all visitors, registered users, and
                        individuals accessing any feature of Devil.ai.
                    </p>
                </section>

                <section>
                    <h2>2. About Devil.ai</h2>
                    <p>
                        Devil.ai is a media analysis and file security platform
                        designed to help users examine digital media for potential
                        manipulation and use available file encryption and vault
                        features.
                    </p>
                    <p>
                        The platform may include AI-powered media analysis, face-related
                        analysis, analysis history, file encryption, file decryption,
                        and secure vault functionality.
                    </p>
                    <p>
                        Devil.ai is provided by [Devil.ai].
                    </p>
                </section>

                <section>
                    <h2>3. Eligibility and User Accounts</h2>
                    <p>
                        You must provide accurate information when creating an account
                        and keep your account information up to date.
                    </p>
                    <ul>
                        <li>You are responsible for maintaining your login credentials.</li>
                        <li>You must not share your account without authorization.</li>
                        <li>You are responsible for activities performed through your account.</li>
                        <li>You must notify the service operator if you suspect unauthorized access.</li>
                        <li>You must not impersonate another person or provide misleading information.</li>
                    </ul>
                </section>

                <section>
                    <h2>4. Acceptable Use</h2>
                    <p>
                        You agree to use Devil.ai only for lawful purposes. You must not:
                    </p>
                    <ul>
                        <li>Upload content that you do not have the right or permission to use.</li>
                        <li>Use the service to harass, threaten, defame, or harm others.</li>
                        <li>Upload illegal content or content that violates another person's rights.</li>
                        <li>Attempt to gain unauthorized access to the platform or its infrastructure.</li>
                        <li>Interfere with the operation, availability, or security of the service.</li>
                        <li>Use the platform to distribute malware or malicious files.</li>
                        <li>Reverse engineer or exploit the service except where applicable law permits it.</li>
                        <li>Use analysis results to make unsupported accusations about individuals.</li>
                    </ul>
                </section>

                <section>
                    <h2>5. Uploaded Media and User Responsibilities</h2>
                    <p>
                        Users may upload images, videos, or other supported media for
                        analysis. You retain responsibility for the content you upload.
                    </p>
                    <p>By uploading media, you confirm that:</p>
                    <ul>
                        <li>You own the content or have the necessary permission to upload it.</li>
                        <li>Your upload does not violate privacy, copyright, or other legal rights.</li>
                        <li>You have any consent required for processing identifiable individuals' media.</li>
                        <li>You understand that uploaded media is processed by the platform's services.</li>
                    </ul>
                    <p>
                        Uploaded media used for analysis is retained on the application's
                        server filesystem in the <code>/uploads</code> directory after
                        processing. It is not automatically deleted after analysis.
                    </p>
                    <p>
                        Do not upload highly sensitive, confidential, or private material
                        unless you understand and accept the storage arrangement.
                    </p>
                </section>

                <section>
                    <h2>6. AI Analysis Disclaimer</h2>
                    <p>
                        Devil.ai uses machine learning models and automated techniques
                        to analyze digital media. These systems can produce inaccurate,
                        incomplete, or misleading results.
                    </p>
                    <ul>
                        <li>An analysis result is an automated prediction, not a verified fact.</li>
                        <li>A confidence score is not a guarantee of correctness.</li>
                        <li>Real media may be incorrectly classified as manipulated.</li>
                        <li>Manipulated media may be incorrectly classified as authentic.</li>
                        <li>Results may vary depending on media quality, format, and model limitations.</li>
                    </ul>
                    <p>
                        You must not treat Devil.ai as a substitute for professional
                        forensic investigation, legal advice, or independent verification.
                        Do not use an automated result as the sole basis for legal,
                        employment, financial, or other significant decisions.
                    </p>
                </section>

                <section>
                    <h2>7. Encryption, Decryption, and Vault Features</h2>
                    <p>
                        Devil.ai may provide encryption, decryption, and vault-related
                        functionality. Users are responsible for understanding how these
                        features work before relying on them.
                    </p>
                    <ul>
                        <li>Keep any encryption passwords or keys under your control.</li>
                        <li>Do not share sensitive credentials with unauthorized individuals.</li>
                        <li>Verify that a file can be decrypted before relying on a backup or copy.</li>
                        <li>Maintain independent backups of important files.</li>
                    </ul>
                    <p>
                        Do not assume that every file stored by the application is encrypted
                        at rest. The actual storage and encryption behavior depends on the
                        implemented feature.
                    </p>
                </section>

                <section>
                    <h2>8. Intellectual Property</h2>
                    <p>
                        The Devil.ai platform, including its design, branding, software,
                        interface, and original materials, is owned by or licensed to
                        [YOUR NAME / COMPANY], unless otherwise stated.
                    </p>
                    <p>
                        You retain your rights to content you upload. You grant the
                        service operator permission to process that content only as
                        necessary to provide and operate the features you use.
                    </p>
                    <p>
                        Nothing in these terms transfers ownership of your uploaded
                        content to the service operator.
                    </p>
                </section>

                <section>
                    <h2>9. Service Availability and Changes</h2>
                    <p>
                        We may modify, improve, suspend, or discontinue features of
                        Devil.ai as the platform develops.
                    </p>
                    <p>
                        We do not guarantee uninterrupted availability, error-free
                        operation, or permanent availability of stored files.
                        Maintenance, technical failures, or infrastructure problems
                        may affect access to the service.
                    </p>
                </section>

                <section>
                    <h2>10. Disclaimer of Warranties</h2>
                    <p>
                        To the extent permitted by applicable law, Devil.ai is provided
                        on an "as is" and "as available" basis. We do not guarantee that
                        the service will always be accurate, secure, uninterrupted, or
                        suitable for every purpose.
                    </p>
                    <p>
                        Nothing in these terms excludes any consumer or other legal
                        rights that cannot lawfully be excluded.
                    </p>
                </section>

                <section>
                    <h2>11. Limitation of Liability</h2>
                    <p>
                        To the extent permitted by applicable law, the service operator
                        will not be responsible for indirect or consequential losses
                        arising from the use of Devil.ai, including losses resulting
                        from inaccurate AI predictions, service interruptions, or
                        unauthorized access.
                    </p>
                    <p>
                        This section does not exclude liability that cannot legally
                        be excluded or limited.
                    </p>
                </section>

                <section>
                    <h2>12. Suspension and Termination</h2>
                    <p>
                        Access to Devil.ai may be suspended or terminated where reasonably
                        necessary, including when a user violates these terms, misuses
                        the platform, or creates a security or legal risk.
                    </p>
                    <p>
                        If your access is terminated, your ability to use the platform
                        may be restricted. The handling of retained files and account
                        information will remain subject to the applicable Privacy Policy
                        and legal requirements.
                    </p>
                </section>

                <section>
                    <h2>13. Changes to These Terms</h2>
                    <p>
                        These Terms & Conditions may be updated when the service,
                        features, or applicable requirements change. The updated version
                        will be published on this page with a revised effective date.
                    </p>
                    <p>
                        Continued use after an update takes effect will be subject to
                        the updated terms, to the extent permitted by applicable law.
                    </p>
                </section>

                <section>
                    <h2>14. Governing Law and Disputes</h2>
                    <p>
                        These terms are subject to the laws of [INSERT APPLICABLE
                        JURISDICTION]. Any disputes will be handled by the courts or
                        dispute-resolution process having jurisdiction under applicable law.
                    </p>
                    <p>
                        Replace this placeholder after confirming the service operator's
                        legal identity and appropriate jurisdiction.
                    </p>
                </section>

                <section>
                    <h2>15. Contact Information</h2>
                    <p>
                        For questions about these Terms & Conditions, contact:
                    </p>
                    <ul>
                        <li>Service: Devil.ai</li>
                        <li>Operator: [Devil.ai]</li>
                        <li>Email: [YOUR SUPPORT EMAIL]</li>
                    </ul>
                </section>

                <p className="border-t border-[#e2eaf7] pt-5 text-sm">
                    Last updated: December 17, 2026
                </p>
            </div>
        </LegalLayout>
    );
}


export function Privacy() {
    return (
        <LegalLayout
            title="Privacy Policy"
            description="Learn how Devil.ai collects, processes, stores, and protects your information."
        >
            <div className="space-y-8 text-[#526581] leading-7">
                <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
                    <p className="font-semibold text-[#102b59]">
                        Important Privacy Notice
                    </p>
                    <p className="mt-1 text-sm">
                        Uploaded media files are retained on the Devil.ai application
                        server in the <code>/uploads</code> directory. Files are not
                        automatically deleted after analysis. Please read the storage
                        and retention sections before uploading media.
                    </p>
                </div>

                <section>
                    <h2>1. Introduction</h2>
                    <p>
                        This Privacy Policy explains how Devil.ai ("we", "our", or
                        "the platform") handles information when you visit or use
                        our services.
                    </p>
                    <p>
                        We aim to explain what information is collected, why it is
                        processed, how it is stored, and what choices may be available
                        to you.
                    </p>
                    <p>
                        Devil.ai is operated by [YOUR NAME / COMPANY / LEGAL ENTITY].
                    </p>
                </section>

                <section>
                    <h2>2. Information We May Collect</h2>
                    <p>
                        Depending on the features you use and the application's
                        implementation, the following categories of information
                        may be processed:
                    </p>

                    <h3>Account Information</h3>
                    <ul>
                        <li>Name or username.</li>
                        <li>Email address.</li>
                        <li>Authentication and account-related information.</li>
                    </ul>

                    <h3>Uploaded Media</h3>
                    <ul>
                        <li>Images and videos uploaded for analysis.</li>
                        <li>Media files submitted to supported processing features.</li>
                        <li>File names, formats, sizes, and related metadata where collected.</li>
                    </ul>

                    <h3>Analysis Information</h3>
                    <ul>
                        <li>AI-generated analysis results.</li>
                        <li>Classification labels and confidence scores.</li>
                        <li>Analysis timestamps and associated records.</li>
                    </ul>

                    <h3>Technical Information</h3>
                    <p>
                        Technical logs, browser information, IP addresses, and error
                        information may be collected if enabled by the application,
                        hosting provider, or infrastructure services.
                    </p>
                </section>

                <section>
                    <h2>3. How We Use Information</h2>
                    <p>Information may be used to:</p>
                    <ul>
                        <li>Create and manage user accounts.</li>
                        <li>Authenticate users and maintain sessions.</li>
                        <li>Process uploaded images and videos.</li>
                        <li>Generate AI-powered media analysis results.</li>
                        <li>Display analysis history and related records.</li>
                        <li>Provide encryption, decryption, and vault functionality.</li>
                        <li>Maintain, troubleshoot, and improve the platform.</li>
                        <li>Detect misuse and investigate security incidents.</li>
                        <li>Respond to user support requests and legal obligations.</li>
                    </ul>
                </section>

                <section>
                    <h2>4. Uploaded Media Storage</h2>
                    <p>
                        When you upload media for analysis, the application receives
                        and processes the file through its backend services.
                    </p>
                    <p>
                        Currently, uploaded media files are stored on the application's
                        server filesystem in a directory named <code>/uploads</code>.
                    </p>
                    <p>
                        <strong>
                            Uploaded media is retained on the server after analysis.
                            It is not automatically deleted when processing finishes.
                        </strong>
                    </p>
                    <p>
                        The platform currently does not provide an automatic deletion
                        period for these uploaded files. They may remain stored until
                        they are manually removed by an authorized operator or through
                        a future storage-management feature.
                    </p>
                    <p>
                        Users should avoid uploading confidential, highly sensitive,
                        or private media unless they understand and accept this
                        storage arrangement.
                    </p>
                </section>

                <section>
                    <h2>5. Analysis Processing</h2>
                    <p>
                        Uploaded media may be processed by the Devil.ai backend and
                        its connected AI analysis service to generate detection results.
                    </p>
                    <p>
                        The processing may involve examining visual content and
                        generating automated predictions, labels, and confidence scores.
                    </p>
                    <p>
                        AI analysis results may also be stored as part of your
                        analysis history, depending on the application's features.
                    </p>
                    <p>
                        AI-generated results are not guaranteed to be accurate and
                        should not be treated as definitive proof of authenticity
                        or manipulation.
                    </p>
                </section>

                <section>
                    <h2>6. Data Retention</h2>
                    <p>
                        We retain information for as long as necessary for the purposes
                        described in this policy, subject to applicable legal requirements
                        and the actual storage practices of the platform.
                    </p>
                    <ul>
                        <li>
                            <strong>Uploaded media:</strong> Retained in the server's
                            <code>/uploads</code> directory after analysis. There is
                            currently no automatic deletion period.
                        </li>
                        <li>
                            <strong>Account information:</strong> Retained as needed
                            to operate and manage user accounts.
                        </li>
                        <li>
                            <strong>Analysis records:</strong> Retained according to
                            the application's database and account-management behavior.
                        </li>
                        <li>
                            <strong>Technical logs:</strong> Retention depends on the
                            application's and infrastructure providers' configurations.
                        </li>
                    </ul>
                    <p>
                        Retention periods may change as the platform develops.
                        Any applicable legal requirements will take priority.
                    </p>
                </section>

                <section>
                    <h2>7. Data Sharing and Third-Party Services</h2>
                    <p>
                        Devil.ai may rely on infrastructure or service providers
                        to operate its features. Depending on the actual deployment,
                        these may include:
                    </p>
                    <ul>
                        <li>Server or hosting providers.</li>
                        <li>Database hosting providers.</li>
                        <li>AI or machine learning processing services.</li>
                        <li>Security, monitoring, or infrastructure providers.</li>
                    </ul>
                    <p>
                        Such providers may process information when necessary to
                        deliver their services. Their identities, locations, and
                        applicable privacy policies should be disclosed here once
                        the production providers have been confirmed.
                    </p>
                    <p>
                        We do not sell personal information as a business practice.
                        Information may be disclosed where required by law or
                        necessary to address security incidents, protect rights,
                        or operate the service.
                    </p>
                </section>

                <section>
                    <h2>8. Data Security</h2>
                    <p>
                        We take reasonable measures intended to protect information
                        handled by Devil.ai. However, no internet-based service or
                        storage system can be guaranteed to be completely secure.
                    </p>
                    <p>
                        Actual safeguards depend on the production configuration,
                        including server access controls, authentication, network
                        security, backups, and file permissions.
                    </p>
                    <p>
                        Users should protect their account credentials and avoid
                        uploading sensitive material unnecessarily.
                    </p>
                </section>

                <section>
                    <h2>9. Cookies and Session Information</h2>
                    <p>
                        Devil.ai may use cookies, tokens, or similar technologies
                        to support authentication, maintain sessions, and provide
                        core application functionality.
                    </p>
                    <p>
                        The exact technologies used depend on the application's
                        implementation. Any analytics or optional tracking tools
                        should be disclosed here if they are introduced.
                    </p>
                </section>

                <section>
                    <h2>10. Your Privacy Choices and Requests</h2>
                    <p>
                        Subject to applicable law, you may have rights to request
                        access to, correction of, or deletion of certain personal
                        information.
                    </p>
                    <p>
                        You can contact the service operator to ask about information
                        associated with your account or to request assistance with
                        your personal information.
                    </p>
                    <p>
                        Please note that Devil.ai currently does not automatically
                        delete uploaded media after analysis and does not currently
                        offer an automatic uploaded-file deletion period.
                        A deletion request may require manual review and handling
                        by the service operator.
                    </p>
                    <p>
                        Requests may be subject to identity verification, applicable
                        legal requirements, and legitimate retention obligations.
                    </p>
                </section>

                <section>
                    <h2>11. Children's Privacy</h2>
                    <p>
                        Devil.ai is not intended to be used by children in violation
                        of applicable age and consent requirements. We do not knowingly
                        seek to collect personal information from children where doing
                        so would violate applicable law.
                    </p>
                    <p>
                        If you believe that a child has provided personal information
                        improperly, contact the service operator.
                    </p>
                </section>

                <section>
                    <h2>12. Changes to This Privacy Policy</h2>
                    <p>
                        This Privacy Policy may be updated when our features, data
                        handling practices, infrastructure, or legal requirements change.
                    </p>
                    <p>
                        The latest version will be published on this page with an
                        updated revision date.
                    </p>
                </section>

                <section>
                    <h2>13. Contact Us</h2>
                    <p>
                        For privacy-related questions, data requests, or concerns,
                        contact:
                    </p>
                    <ul>
                        <li>Service: Devil.ai</li>
                        <li>Operator: [Devil.ai]</li>
                        <li>Email: [YOUR SUPPORT EMAIL]</li>
                    </ul>
                </section>

                <p className="border-t border-[#e2eaf7] pt-5 text-sm">
                    Last updated: December 17, 2026
                </p>
            </div>
        </LegalLayout>
    );
}



export function DocsHome() {
    return (
        <div className="min-h-screen bg-[#f7f9fd] px-5 py-16 sm:px-8">
            <div className="mx-auto max-w-5xl">
                <Link to="/" className="mb-16 inline-flex items-center gap-3">
                    <img
                        src="/favicon.png"
                        alt="Devil.ai"
                        className="h-10 w-10 rounded-xl"
                    />
                    <span className="text-xl font-bold text-[#102b59]">
                        Devil<span className="text-[#3978dc]">.ai</span>
                    </span>
                </Link>

                <div className="mb-12">
                    <span className="text-xs font-bold uppercase tracking-widest text-[#3978dc]">
                        Documentation Center
                    </span>
                    <h1 className="mt-4 text-4xl font-bold tracking-tight text-[#102b59] sm:text-5xl">
                        How can we help you?
                    </h1>
                    <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-500">
                        Explore guides, learn how to use Devil.ai, or understand how
                        to integrate and work with the platform.
                    </p>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                    <Link
                        to="/docs/user"
                        className="group rounded-2xl border border-[#e2eaf7] bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
                    >
                        <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#edf3ff] text-[#3978dc]">
                            <BookOpen size={23} />
                        </div>
                        <h2 className="text-xl font-bold text-[#102b59]">
                            User Documentation
                        </h2>
                        <p className="mt-3 text-sm leading-7 text-slate-500">
                            Learn how to analyze media, detect deepfakes, encrypt files,
                            and manage your secure vault.
                        </p>
                        <span className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#3978dc]">
                            Explore user guide
                            <ArrowRight size={16} className="transition group-hover:translate-x-1" />
                        </span>
                    </Link>

                    <Link
                        to="/docs/developer"
                        className="group rounded-2xl border border-[#e2eaf7] bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
                    >
                        <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#edf3ff] text-[#3978dc]">
                            <Code2 size={23} />
                        </div>
                        <h2 className="text-xl font-bold text-[#102b59]">
                            Developer Documentation
                        </h2>
                        <p className="mt-3 text-sm leading-7 text-slate-500">
                            Explore the architecture, development setup, API references,
                            and security guidelines.
                        </p>
                        <span className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#3978dc]">
                            Explore developer docs
                            <ArrowRight size={16} className="transition group-hover:translate-x-1" />
                        </span>
                    </Link>
                </div>

                <div className="mt-10 flex flex-wrap gap-6 border-t border-[#e2eaf7] pt-7 text-sm text-slate-500">
                    <Link to="/terms" className="transition hover:text-[#3978dc]">
                        Terms & Conditions
                    </Link>
                    <Link to="/privacy" className="transition hover:text-[#3978dc]">
                        Privacy Policy
                    </Link>
                    <Link to="/" className="transition hover:text-[#3978dc]">
                        Back to Home
                    </Link>
                </div>
            </div>
        </div>
    );
}
