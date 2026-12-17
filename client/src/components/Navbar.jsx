import { Link, useNavigate, useLocation } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { SidebarContext } from "../context/SidebarContext";
import { motion, AnimatePresence } from "motion/react";
import {
  User,
  LogOut,
  LayoutDashboard,
  UploadCloud,
  History,
  Lock,
  Unlock,
  Menu,
  ChevronLeft,
  ChevronRight,
  Archive,
  X,
  BookOpen,
  FileText,
  ShieldCheck,
} from "lucide-react";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { collapsed, setCollapsed, mobileOpen, setMobileOpen } =
    useContext(SidebarContext);

  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const links = [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "Upload Media", path: "/upload", icon: UploadCloud },
    { name: "Analysis History", path: "/history", icon: History },
    { name: "Encrypt", path: "/encrypt", icon: Lock },
    { name: "Decrypt", path: "/decrypt", icon: Unlock },
    { name: "Vault", path: "/vault", icon: Archive },
  ];

  const resourceLinks = [
    { name: "Documentation", path: "/docs", icon: BookOpen },
    { name: "Terms & Conditions", path: "/terms", icon: FileText },
    { name: "Privacy Policy", path: "/privacy", icon: ShieldCheck },
  ];

  const sidebarVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.055,
        delayChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.25, ease: "easeOut" },
    },
  };

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setMobileOpen(true)}
        className="md:hidden fixed top-4 left-4 z-30 rounded-xl border border-[#dce5f2] bg-white p-2.5 text-[#102b59] shadow-sm transition-all hover:bg-[#edf3ff] cursor-pointer"
      >
        <Menu size={20} />
      </button>

      {/* Mobile backdrop */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-40 bg-[#07152d]/40 backdrop-blur-sm md:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{
          width: collapsed ? 96 : 256,
          x: mobileOpen ? 0 : undefined,
        }}
        className={`fixed md:sticky inset-y-0 left-0 z-50 h-screen shrink-0
        border-r border-[#e5ebf5] bg-white
        flex flex-col px-4 py-5
        shadow-[4px_0_24px_rgba(16,43,89,0.03)]
        transition-transform duration-300 ease-in-out
        ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
        md:translate-x-0
        ${collapsed ? "md:w-24" : "md:w-64"} w-64`}
        style={{ width: undefined }}
      >
        {/* Brand */}
        {/* Brand */}
        <div className="flex items-center justify-between mb-10 px-1">
          <Link to="/" className="flex items-center gap-2.5 min-w-0">
            <img
              src="/favicon.png"
              alt="Devil.ai"
              className="w-9 h-9 rounded-lg shrink-0 object-contain"
            />

            {!collapsed && (
              <span className="text-[#102b59] text-xl font-bold tracking-tight">
                Devil<span className="text-[#3978dc]">.ai</span>
              </span>
            )}
          </Link>

          {/* Desktop collapse */}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden md:flex items-center justify-center p-1.5 rounded-lg text-slate-400 hover:text-[#3978dc] hover:bg-[#edf3ff] transition-colors cursor-pointer"
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? (
              <ChevronRight size={18} />
            ) : (
              <ChevronLeft size={18} />
            )}
          </button>

          {/* Mobile close */}
          <button
            onClick={() => setMobileOpen(false)}
            className="md:hidden p-1.5 rounded-lg text-slate-400 hover:bg-[#edf3ff] hover:text-[#102b59] cursor-pointer"
          >
            <X size={19} />
          </button>
        </div>

        {/* Navigation label */}
        {!collapsed && (
          <p className="px-3 mb-3 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
            Workspace
          </p>
        )}

        {/* Navigation links */}
        <motion.nav
          variants={sidebarVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-1.5 flex-1"
        >
          {links.map((link) => {
            const isActive = location.pathname === link.path;
            const Icon = link.icon;

            return (
              <motion.div key={link.path} variants={itemVariants}>
                <Link
                  to={link.path}
                  onClick={() => setMobileOpen(false)}
                  title={collapsed ? link.name : ""}
                  className={`relative group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer
                    ${isActive
                      ? "bg-[#edf3ff] text-[#245db5]"
                      : "text-slate-500 hover:bg-[#f5f8fd] hover:text-[#102b59]"
                    }
                    ${collapsed ? "md:justify-center" : ""}`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-sidebar"
                      className="absolute left-0 top-2 bottom-2 w-0.75 rounded-r-full bg-[#3978dc]"
                      transition={{
                        type: "spring",
                        stiffness: 350,
                        damping: 30,
                      }}
                    />
                  )}

                  <Icon
                    size={19}
                    strokeWidth={isActive ? 2.3 : 1.9}
                    className={`shrink-0 transition-colors ${isActive
                      ? "text-[#3978dc]"
                      : "text-slate-400 group-hover:text-[#3978dc]"
                      }`}
                  />

                  {!collapsed && (
                    <span>{link.name}</span>
                  )}
                </Link>
              </motion.div>
            );
          })}
        </motion.nav>

        {/* Resources */}
        <div className="mt-6">
          {!collapsed && (
            <p className="px-3 mb-3 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
              Resources
            </p>
          )}

          <motion.nav className="flex flex-col gap-1.5">
            {resourceLinks.map((link) => {
              const isActive =
                location.pathname === link.path ||
                (link.path === "/docs" && location.pathname.startsWith("/docs/"));

              const Icon = link.icon;

              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileOpen(false)}
                  title={collapsed ? link.name : ""}
                  className={`relative group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer
            ${isActive
                      ? "bg-[#edf3ff] text-[#245db5]"
                      : "text-slate-500 hover:bg-[#f5f8fd] hover:text-[#102b59]"
                    }
            ${collapsed ? "md:justify-center" : ""}`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-resource"
                      className="absolute left-0 top-2 bottom-2 w-0.75 rounded-r-full bg-[#3978dc]"
                    />
                  )}

                  <Icon
                    size={19}
                    className={`shrink-0 ${isActive
                        ? "text-[#3978dc]"
                        : "text-slate-400 group-hover:text-[#3978dc]"
                      }`}
                  />

                  {!collapsed && <span>{link.name}</span>}
                </Link>
              );
            })}
          </motion.nav>
        </div>

        {/* Bottom profile section */}
        <div className="border-t border-[#e5ebf5] pt-4 mt-5">
          <div
            title={collapsed ? user?.name : ""}
            className={`flex items-center gap-3 px-2 py-2 mb-3 ${collapsed ? "md:justify-center" : ""
              }`}
          >
            <div className="w-9 h-9 shrink-0 rounded-full bg-[#edf3ff] border border-[#dce8fa] flex items-center justify-center">
              <User size={17} className="text-[#3978dc]" />
            </div>

            {!collapsed && (
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#102b59] truncate">
                  {user?.name || "User"}
                </p>
                <p className="text-[10px] text-slate-400">
                  Account
                </p>
              </div>
            )}
          </div>

          {/* Logout */}
          <button
            onClick={handleLogout}
            title={collapsed ? "Logout" : ""}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-red-500 hover:bg-red-50 hover:text-red-600 transition-all duration-200 cursor-pointer
              ${collapsed ? "md:justify-center" : "text-left"}`}
          >
            <LogOut size={18} className="shrink-0" />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </motion.aside>
    </>
  );
};

export default Navbar;