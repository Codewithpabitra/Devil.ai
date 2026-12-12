import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { SidebarContext } from "../context/SidebarContext";
import logo from "../../public/favicon.png";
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
  Archive
} from "lucide-react";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { collapsed, setCollapsed, mobileOpen, setMobileOpen } =
    useContext(SidebarContext);
  const navigate = useNavigate();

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

  return (
    <>
      {/* Mobile hamburger — floats over content, hidden on desktop */}
      <button
        onClick={() => setMobileOpen(true)}
        className="md:hidden fixed top-4 left-4 z-30 bg-slate-900 border border-slate-800 p-2 rounded-lg text-slate-300"
      >
        <Menu size={20} />
      </button>

      {/* Backdrop — mobile only, shown while drawer is open */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 bg-black/60 z-40 md:hidden"
        />
      )}

      <div
        className={`fixed md:static inset-y-0 left-0 z-50 min-h-screen bg-slate-900 border-r border-slate-800 flex flex-col p-4
          transition-all duration-300 ease-in-out
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0
          ${collapsed ? "md:w-24" : "md:w-64"} w-64`}
      >
        <div className="flex items-center justify-between mb-8">
          <Link
            to="/"
            className="text-white text-xl font-bold flex items-center gap-2 overflow-hidden"
          >
            <img className="w-9 h-9 rounded-lg shrink-0" src={logo} alt="Devil.ai" />
            {!collapsed && <span>Devil.ai</span>}
          </Link>

          {/* Desktop collapse toggle */}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden md:flex text-slate-400 hover:text-white p-1 cursor-pointer"
          >
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>

          {/* Mobile close */}
          <button
            onClick={() => setMobileOpen(false)}
            className="md:hidden text-slate-400 hover:text-white"
          >
            <ChevronLeft size={18} />
          </button>
        </div>

        <nav className="flex flex-col gap-1 flex-1">
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileOpen(false)}
              title={collapsed ? link.name : ""}
              className={`text-slate-300 hover:bg-slate-800 hover:text-white px-3 py-2 rounded text-sm flex items-center gap-3 ${
                collapsed ? "md:justify-center" : ""
              }`}
            >
              <link.icon size={18} className="shrink-0" />
              {!collapsed && <span>{link.name}</span>}
            </Link>
          ))}
        </nav>

        <div className="border-t border-slate-800 pt-4">
          <p
            title={collapsed ? user?.name : ""}
            className={`text-slate-400 text-sm mb-2 flex items-center gap-2 px-2 ${
              collapsed ? "md:justify-center" : ""
            }`}
          >
            <User size={18} className="shrink-0" />
            {!collapsed && <span className="truncate">{user?.name}</span>}
          </p>
          <button
            onClick={handleLogout}
            title={collapsed ? "Logout" : ""}
            className={`w-full text-red-400 hover:bg-slate-800 px-3 py-2 rounded text-sm font-semibold cursor-pointer flex items-center gap-2 ${
              collapsed ? "md:justify-center" : "text-left"
            }`}
          >
            <LogOut size={18} className="text-white shrink-0" />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </div>
    </>
  );
};

export default Navbar;