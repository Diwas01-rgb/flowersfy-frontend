import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";

function PetalMark() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="shrink-0">
      <path
        d="M12 2C12 2 16 6 16 10.5C16 13 14.2 15 12 15C9.8 15 8 13 8 10.5C8 6 12 2 12 2Z"
        fill="#C97B84"
      />
      <path
        d="M12 22C12 22 8 18 8 13.5C8 11 9.8 9 12 9C14.2 9 16 11 16 13.5C16 18 12 22 12 22Z"
        fill="#3F5138"
      />
    </svg>
  );
}

export default function Navbar() {
  const { totalItems } = useCart();
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  function handleLogout() {
    logout();
    setOpen(false);
    navigate("/");
  }

  const linkClass = ({ isActive }) =>
    `text-sm tracking-wide transition-colors ${
      isActive ? "text-[#3F5138] font-semibold" : "text-stone-600 hover:text-[#3F5138]"
    }`;

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F0]/95 backdrop-blur border-b border-stone-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-serif text-xl text-[#3F5138]">
          <PetalMark />
          Flowersfy
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <NavLink to="/" end className={linkClass}>
            Shop
          </NavLink>
          {isAuthenticated && (
            <NavLink to="/dashboard" className={linkClass}>
              My Orders
            </NavLink>
          )}
          {isAdmin && (
            <NavLink to="/admin" className={linkClass}>
              Admin
            </NavLink>
          )}
        </nav>

        <div className="flex items-center gap-4">
          <Link
            to="/cart"
            className="relative text-stone-700 hover:text-[#3F5138] transition-colors"
            aria-label="Cart"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="9" cy="20" r="1.4" fill="currentColor" stroke="none" />
              <circle cx="18" cy="20" r="1.4" fill="currentColor" stroke="none" />
              <path d="M2.5 3h2l2.2 12.1a1.8 1.8 0 0 0 1.78 1.4h8.6a1.8 1.8 0 0 0 1.77-1.44L21 7H6" />
            </svg>
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#C97B84] text-white text-[10px] leading-none rounded-full h-4 w-4 flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>

          {isAuthenticated ? (
            <div className="hidden md:flex items-center gap-3">
              <span className="text-sm text-stone-500">Hi, {user?.name || user?.email}</span>
              <button
                onClick={handleLogout}
                className="text-sm text-stone-600 hover:text-[#3F5138] underline underline-offset-2"
              >
                Log out
              </button>
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-3">
              <Link to="/login" className="text-sm text-stone-600 hover:text-[#3F5138]">
                Log in
              </Link>
              <Link
                to="/register"
                className="text-sm bg-[#3F5138] text-white px-4 py-2 rounded-full hover:bg-[#334330] transition-colors"
              >
                Sign up
              </Link>
            </div>
          )}

          <button
            className="md:hidden text-stone-700"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-stone-200 bg-[#FAF7F0] px-4 py-3 flex flex-col gap-3">
          <NavLink to="/" end className={linkClass} onClick={() => setOpen(false)}>
            Shop
          </NavLink>
          {isAuthenticated && (
            <NavLink to="/dashboard" className={linkClass} onClick={() => setOpen(false)}>
              My Orders
            </NavLink>
          )}
          {isAdmin && (
            <NavLink to="/admin" className={linkClass} onClick={() => setOpen(false)}>
              Admin
            </NavLink>
          )}
          {isAuthenticated ? (
            <button onClick={handleLogout} className="text-left text-sm text-stone-600">
              Log out
            </button>
          ) : (
            <>
              <Link to="/login" className="text-sm text-stone-600" onClick={() => setOpen(false)}>
                Log in
              </Link>
              <Link to="/register" className="text-sm text-stone-600" onClick={() => setOpen(false)}>
                Sign up
              </Link>
            </>
          )}
        </div>
      )}
    </header>
  );
}
