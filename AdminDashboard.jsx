import DashboardLayout from "../../components/DashboardLayout.jsx"
import EmptyPage from "../../components/EmptyPage.jsx"


export default function AdminDashboard() {
    return (
        <DashboardLayout role="admin">
            <EmptyPage title="Dashboard" subtitle="Reviews to check, accounts and system activity." figma="27" />
        </DashboardLayout>
    )
}
