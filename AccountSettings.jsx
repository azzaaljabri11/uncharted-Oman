import { useSelector } from "react-redux"
import { Container } from "reactstrap"
import DashboardLayout from "../../components/DashboardLayout.jsx"
import ChangePasswordBox from "../../components/ChangePasswordBox.jsx"

export default function AccountSettings() {
    const role = useSelector((state) => state.user.currentUser?.role)

    const content = (
        <Container fluid className="page">
            <h1 className="page-title">Account settings</h1>
            <p className="page-subtitle">Change your details, password, theme and language.</p>

            {(role === "user" || role === "owner") && <ChangePasswordBox />}
        </Container>
    )

    if (role === "owner") {
        return <DashboardLayout role="owner">{content}</DashboardLayout>
    }
    return content
}
