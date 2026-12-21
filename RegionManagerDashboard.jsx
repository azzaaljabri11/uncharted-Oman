import DashboardLayout from "../../components/DashboardLayout.jsx"
import EmptyPage from "../../components/EmptyPage.jsx"

export default function RegionManagerDashboard() {
    return (
        <DashboardLayout role="regionManager">
            <EmptyPage title="Dashboard" subtitle="Overview of your region." figma="-" />
        </DashboardLayout>
    )
}
