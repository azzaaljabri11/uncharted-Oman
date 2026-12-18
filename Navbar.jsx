import { useState } from "react"
import { useSelector } from "react-redux"
import { Link, NavLink } from "react-router-dom"
import { FiGlobe, FiMoon, FiLogOut } from "react-icons/fi"
import Logo from "./Logo.jsx"
import LogoutModal from "./LogoutModal.jsx"
import "./Navbar.css"


const profileLink = {
    user: "/profile",
    owner: "/owner",
    regionManager: "/regionManager",
    admin: "/admin"
}

export default function Navbar() {
    const currentUser = useSelector((state) => state.user.currentUser)
    const [showLogout, setShowLogout] = useState(false)

    return (
        <>
            <nav className="top-nav">
                <Link to="/" className="text-decoration-none"><Logo /></Link>

                <div className="nav-right">
                    <NavLink to="/" end className="nav-item-link">Home</NavLink>
                    <NavLink to="/about" className="nav-item-link">About us</NavLink>
                    <NavLink to="/explore" className="nav-item-link">Explore destinations</NavLink>
                    <NavLink to="/map" className="nav-item-link">Map</NavLink>

                    <span className="nav-divider"></span>

                    <span className="nav-icon"><FiGlobe /> <b>EN</b></span>
                    <span className="nav-icon"><FiMoon /></span>

                    {currentUser?.email ? (
                        <>
                            <Link to={profileLink[currentUser.role]} className="nav-user">
                                <span className="avatar">{currentUser.fullName?.charAt(0).toUpperCase()}</span>
                                <b>{currentUser.fullName?.split(" ")[0]}</b>
                            </Link>
                            <span className="nav-logout" title="Log out" onClick={() => setShowLogout(true)}>
                                <FiLogOut />
                            </span>
                        </>
                    ) : (
                        <Link to="/login" className="btn-outline-main nav-signin">Sign in</Link>
                    )}
                </div>
            </nav>

            <LogoutModal isOpen={showLogout} toggle={() => setShowLogout(false)} />
        </>
    )
}