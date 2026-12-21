import { useNavigate } from "react-router-dom"
import { FiCheck } from "react-icons/fi"
import AuthLayout from "../../components/AuthLayout.jsx"
import "./ResetDone.css"


export default function ResetDone() {
    const navigate = useNavigate()

    return (
        <AuthLayout>
            <div className="done-icon"><FiCheck /></div>
            <h1>Password updated</h1>
            <p className="auth-sub">You can now sign in with your new password.</p>
            <button className="btn-main" onClick={() => navigate("/login")}>Sign in</button>
        </AuthLayout>
    )
}
