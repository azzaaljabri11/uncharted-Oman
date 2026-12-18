import { useState } from "react"
import { useSelector } from "react-redux"
import { NavLink } from "react-router-dom"
import { FiLogOut } from "react-icons/fi"
import LogoutModal from "./LogoutModal.jsx"
import "./Sidebar.css"

const menus = {
    owner: {
        title: "PLACE OWNER",
        links: [
            { to: "/owner", label: "Dashboard" },
            { to: "/owner/submit", label: "Submit destination" },
            { to: "/owner/submissions", label: "My submissions" },
            { to: "/owner/reviews", label: "My reviews" },
            { to: "/owner/profile", label: "Profile" }
        ]
    },
    regionManager: {
        title: "REGION MANAGER",
        links: [
            { to: "/regionManager", label: "Dashboard" },
            { to: "/regionManager/submissions", label: "Submissions" },
            { to: "/regionManager/reports", label: "Reports" }
        ]
    },
    admin: {
        title: "ADMINISTRATOR",
        links: [
            { to: "/admin", label: "Dashboard" },
            { to: "/admin/reviews", label: "Reviews" },
            { to: "/admin/users", label: "Users" },
            { to: "/admin/reports", label: "Reports" }
        ]
    }
}

export default function Sidebar({ role }) {
    const region = useSelector((state) => state.user.currentUser?.region)
    const [showLogout, setShowLogout] = useState(false)
    const menu = menus[role]

    return (
        <>
            <aside className="sidebar">
                <div>
                    <p className="sidebar-title">{menu.title}</p>
                    {role === "regionManager" && <p className="sidebar-region">{region}</p>}

                    {menu.links.map((link) => (
                        <NavLink key={link.to} to={link.to} end className="sidebar-link">
                            {link.label}
                        </NavLink>
                    ))}
                </div>

                <span className="sidebar-logout" onClick={() => setShowLogout(true)}>
                    <FiLogOut /> Log out
                </span>
            </aside>

            <LogoutModal isOpen={showLogout} toggle={() => setShowLogout(false)} />
        </>
    )
}
