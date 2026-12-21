import { Link } from "react-router-dom"
import Logo from "./Logo.jsx"
import authPhoto from "../assets/layout.jpeg"
import "./AuthLayout.css"


export default function AuthLayout({ children }) {
    return (
        <div className="auth-page">
            <div className="auth-left">
                <div className="auth-photo" style={{ backgroundImage: `url(${authPhoto})` }}>
                    <div className="auth-logo"><Logo light /></div>
                </div>
                <div className="auth-text">
                    <h2>Discover what makes Oman extraordinary.</h2>
                    <p>Travel beyond the familiar. Explore with a community that loves every corner of Oman.</p>
                </div>
            </div>

            <div className="auth-right">
                <Link to="/" className="back-home">Back to home</Link>
                <div className="auth-form">{children}</div>
            </div>
        </div>
    )
}
