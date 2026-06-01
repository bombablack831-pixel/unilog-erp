import { NavLink } from "react-router-dom";
import logo from "../../assets/unilog-logo.png";
import unilog from "../../assets/unilog.png";


const navSections = [
    {
        label: "Leads",
        items: [
            { label: "Lead pipeline", path: "/leads", icon: "funnel" },
            
        ],
    },
    {
        label: "Field",
        items: [
            { label: "Tasks", path: "/tasks", icon: "tasks" },
            { label: "GPS tracker", path: "/gps-tracker", icon: "gps" },
            { label: "Attendance", path: "/attendance", icon: "attendance" },
            { label: "Travel claims", path: "/travel-claims", icon: "travel" },
        ],
    },
    {
        label: "CRM",
        items: [
            { label: "Customers", path: "/customers", icon: "customers" },
            { label: "Quotations", path: "/quotations", icon: "quotations" },
            { label: "Payments", path: "/payments", icon: "payments" },
        ],
    },
    {
        label: "Admin",
        items: [
            { label: "Reports", path: "/reports", icon: "reports" },
            { label: "Settings", path: "/settings", icon: "settings" },
        ],
    },
];

const navIcons = {
    funnel: (
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path
                d="M4 4h16l-6 7v5l-4 2v-7L4 4Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    ),
    userPlus: (
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <circle cx="10" cy="8" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M4 20c0-3.3 2.7-6 6-6s6 2.7 6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M19 8v6M22 11h-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
    ),
    tasks: (
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <rect x="4" y="5" width="16" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M7 9h4M7 13h4M7 17h4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M16 9l1.5 1.5L20 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    ),
    gps: (
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M12 2c4.4 0 8 3.6 8 8 0 5.5-8 12-8 12S4 15.5 4 10c0-4.4 3.6-8 8-8Z" fill="none" stroke="currentColor" strokeWidth="2" />
            <circle cx="12" cy="10" r="2.5" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
    ),
    attendance: (
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <rect x="4" y="5" width="16" height="15" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M4 9h16" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M8 13l2 2 4-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    ),
    travel: (
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M2 16l20-8-5 7-5-2-3 3-2-5Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    ),
    customers: (
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <circle cx="9" cy="8" r="3" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M3 20c1.8-3.3 5.5-6 10-6s8.2 2.7 10 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <circle cx="17" cy="8" r="2.5" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
    ),
    quotations: (
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M5 4h14v16H5z" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M8 8h8M8 12h6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M16 16h2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
    ),
    payments: (
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <rect x="3" y="7" width="18" height="10" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M3 11h18" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M7 15h3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
    ),
    reports: (
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M6 18V10M12 18V8M18 18v-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M4 20h16" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
    ),
    settings: (
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 7.14 9a1.65 1.65 0 0 0 1-1.51V7a2 2 0 0 1 4 0v.09c0 .66.38 1.26 1 1.51a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 .33 1.82Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    ),
};

const Sidebar = ({ collapsed, setCollapsed }) => {

    return (
        <aside
            className={`fixed top-0 left-0 bottom-0 h-screen flex flex-col gap-2.5 bg-[#5a3278] border-r border-gray-200 py-5 overflow-hidden z-20 transition-[width] duration-200 ease-in-out${
                collapsed ? "w-20" : "w-[180px]"
            }`}
        >
            {/* Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-2.5 px-5 py-4 bg-white border-b border-white/10 relative">
                <div className="m-0">
                    <NavLink to="/" className="inline-flex items-center gap-2 no-underline text-inherit" aria-label="Unilog Derma home">
                        {collapsed ? (
                            <img src={unilog} alt="UD" className="w-8 h-auto block mr-[10px]" />
                        ) : (
                            <img src={logo} alt="Unilog Derma" className="w-[140px] h-auto mr-[10px] block" />
                        )}
                    </NavLink>
                </div>

                <button
                    className="border-none bg-white text-gray-900 w-9 h-9 rounded-full cursor-pointer transition-[background,transform] duration-200 inline-flex items-center justify-content-center shadow-[0_6px_16px_rgba(0,0,0,0.18)] absolute top-3 -right-4 z-20 pr-2.5 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-300/50 flex items-center justify-center"
                    aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                    onClick={() => setCollapsed((prev) => !prev)}
                    type="button"
                >
                    <svg
                        viewBox="0 0 24 24"
                        width="20"
                        height="20"
                        aria-hidden="true"
                        focusable="false"
                        className={`block w-[18px] h-[18px] text-gray-900 transition-transform duration-[220ms] ease-[cubic-bezier(.2,.9,.3,1)]${
                            collapsed ? "rotate-180" : "rotate-0"
                        }`}
                    >
                        <polyline
                            points="8 4 16 12 8 20"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </button>
            </div>

            {/* Body */}
            <div className="sidebar-scroll flex-1 min-h-0 overflow-y-auto pb-5">

                {navSections.map((section) => (
                    <div className="flex flex-col gap-2 "key={section.label}>
                        {/* Section label */}
                        <div
                            className={`px-5 pt-2.5 pb-1.5 text-[11px] uppercase tracking-[0.2em] text-white  ${
                                collapsed ? "hidden" : ""
                            }`}
                        >
                            {section.label}
                        </div>

                        {/* Nav items */}
                        {section.items.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                className={({ isActive }) =>
                                    `flex items-center gap-2.5 px-5 py-2.5 text-white no-underline text-sm font-semibold rounded-[10px] transition-[background,color] duration-200 
                                    ${collapsed ? "justify-center px-0" : ""}
                                    ${isActive ? "bg-white !text-[#8f58b4]" : "hover:bg-white hover:text-[#151f35]"}`
                                }
                            >
                                <span className="w-5 h-5 inline-flex items-center justify-center text-inherit flex-shrink-0">
                                    {navIcons[item.icon]}
                                </span>
                                <span className={`whitespace-nowrap  ${collapsed ? "hidden" : ""}`}>
                                    {item.label}
                                </span>
                            </NavLink>
                        ))}
                    </div>
                ))}
            </div>
        </aside>
    );
};

export default Sidebar;
