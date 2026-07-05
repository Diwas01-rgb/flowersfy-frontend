import { NavLink } from "react-router-dom";

const links = [
  { to: "/admin", label: "Overview", end: true },
  { to: "/admin/products", label: "Products" },
  { to: "/admin/orders", label: "Orders" },
  { to: "/admin/users", label: "Users" },
];

export default function AdminLayout({ title, children }) {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="font-serif text-3xl text-[#3F5138] mb-6">{title}</h1>
      <div className="flex gap-2 mb-8 border-b border-stone-200">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) =>
              `px-4 py-2 text-sm border-b-2 -mb-px transition-colors ${
                isActive
                  ? "border-[#3F5138] text-[#3F5138] font-medium"
                  : "border-transparent text-stone-500 hover:text-[#3F5138]"
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </div>
      {children}
    </div>
  );
}
