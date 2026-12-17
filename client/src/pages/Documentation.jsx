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
                            to="/login"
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
            description="Terms governing your access to and use of Devil.ai."
        >
            <h2 className="mb-3 font-bold text-[#102b59]">Draft — legal review required</h2>
            <p>
                This is a placeholder. Before publication, add the provider's legal
                identity, permitted use, account responsibilities, intellectual
                property terms, disclaimers, limitations of liability, termination
                provisions, governing law, and dispute resolution process.
            </p>
            <p className="mt-4">
                Do not publish this placeholder as a final legal agreement.
            </p>
        </LegalLayout>
    );
}

export function Privacy() {
    return (
        <LegalLayout
            title="Privacy Policy"
            description="How Devil.ai handles personal information and uploaded content."
        >
            <h2 className="mb-3 font-bold text-[#102b59]">Draft — legal review required</h2>
            <p>
                This is a placeholder. Document the information actually collected,
                media processing, storage and retention, third-party providers,
                analytics, cookies, security measures, deletion rights, and privacy
                contact information.
            </p>
            <p className="mt-4">
                Do not claim files are never stored or shared unless the actual
                implementation and service providers have been verified.
            </p>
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
