import DashboardLayout from "../../components/DashboardLayout.jsx"
import EmptyPage from "../../components/EmptyPage.jsx"

export default function RegionReports() {
    return (
        <DashboardLayout role="regionManager">
            <EmptyPage title="Reports" subtitle="Reports about places in your region." figma="26" />
        </DashboardLayout>
    )
}
