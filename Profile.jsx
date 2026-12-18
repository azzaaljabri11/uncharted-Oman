import { useState } from "react"
import { useSelector } from "react-redux"
import { Link } from "react-router-dom"
import { Container } from "reactstrap"
import { FiLogOut } from "react-icons/fi"
import LogoutModal from "../../components/LogoutModal.jsx"
import "./Profile.css"


export default function Profile() {
    const currentUser = useSelector((state) => state.user.currentUser)
    const [showLogout, setShowLogout] = useState(false)

    return (
        <Container fluid className="page">
            <div className="profile-layout">
               
                <div className="profile-card">
                    <div className="big-avatar">{currentUser.fullName?.charAt(0).toUpperCase()}</div>
                    <p className="card-name">{currentUser.fullName}</p>
                    <p className="card-role">Regular User</p>

                    <Link to="/edit-profile" className="card-item">Edit profile</Link>
                    <Link to="/settings" className="card-item">Account settings</Link>
                    <div className="card-item">Dark theme <span className="card-toggle"></span></div>
                    <div className="card-item">Language <b>EN | عربي</b></div>
                    <div className="card-item card-logout" onClick={() => setShowLogout(true)}>
                        <FiLogOut /> Log out
                    </div>
                </div>

               
                <div className="profile-main">
                    <h1 className="page-title">My profile</h1>
                    <p className="page-subtitle">Manage your account and see your activity.</p>
                </div>
            </div>

            <LogoutModal isOpen={showLogout} toggle={() => setShowLogout(false)} />
        </Container>
    )
}
