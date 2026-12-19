import {
  LayoutDashboard,
  Building2,
  BriefcaseBusiness,
  Users,
  ChartNoAxesCombined,
  LogOut,
  Rocket,
  ArrowRight,
} from "lucide-react";

import { Link, NavLink } from "react-router-dom";

const EmployerSidebar = () => {
  const navLinks = [
    {
      icon: LayoutDashboard,
      name: "Dashboard",
      path: "dashboard",
    },
    {
      icon: Building2,
      name: "Company Profile",
      path: "profile",
    },
    {
      icon: BriefcaseBusiness,
      name: "My Jobs",
      path: "my-jobs",
    },
    {
      icon: Users,
      name: "Applications",
      path: "applications",
    },
    {
      icon: ChartNoAxesCombined,
      name: "Analytics",
      path: "analytics",
    },
  ];

  return (
    <aside className="flex w-64 h-full overflow-y-auto hide-scrollbar shrink-0 flex-col bg-slate-900 px-4 py-6">
      {/* Brand */}

      {/* Navigation */}
      <nav className="flex-1">
        <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
          Workspace
        </p>

        <ul className="flex flex-col gap-2">
          {navLinks.map((item) => {
            const Icon = item.icon;

            return (
              <li key={item.path}>
                <NavLink
                  to={`/employer/${item.path}`}
                  end
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-blue-600 text-white shadow-sm"
                        : "text-slate-300 hover:bg-slate-800 hover:text-white"
                    }`
                  }
                >
                  <Icon size={19} strokeWidth={1.8} />
                  <span>{item.name}</span>
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom Section */}
      <div className="mt-6 space-y-5">
        {/* Promotional Card */}
        <div className="rounded-xl border border-slate-700 bg-slate-800 p-4">
          <Rocket size={26} className="mb-3 text-blue-400" />

          <h3 className="text-sm font-semibold text-white">
            Grow your Business
          </h3>

          <p className="mt-2 text-xs leading-relaxed text-slate-400">
            Post jobs and find the best talents for your company.
          </p>

          <Link
            to="/postjob"
            className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-white px-3 py-2 text-sm font-medium text-blue-600 transition-colors hover:bg-blue-50"
          >
            Post a Job
            <ArrowRight size={15} />
          </Link>
        </div>

        {/* Logout */}
        <button
          type="button"
          className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-slate-300 transition-colors hover:bg-red-500/10 hover:text-red-400"
        >
          <LogOut size={19} />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default EmployerSidebar;
