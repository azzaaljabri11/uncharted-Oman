import DashboardLayout from "../../components/DashboardLayout.jsx"
import EmptyPage from "../../components/EmptyPage.jsx"

export default function OwnerDashboard() {
    return (
        <DashboardLayout role="owner">
            <EmptyPage title="Dashboard" subtitle="Track your destinations from submission to publication." figma="20" />
        </DashboardLayout>
    )
}
