import { Link } from "react-router-dom"
import { Container } from "reactstrap"
import { FiSettings } from "react-icons/fi"
import DashboardLayout from "../../components/DashboardLayout.jsx"

export default function OwnerProfile() {
    return (
        <DashboardLayout role="owner">
            <Container fluid className="page">
                <h1 className="page-title">Profile</h1>
                <p className="page-subtitle">Manage your account details.</p>

                <Link to="/settings" className="btn-outline-main text-decoration-none">
                    <FiSettings className="me-2" />Account settings
                </Link>
            </Container>
        </DashboardLayout>
    )
}
