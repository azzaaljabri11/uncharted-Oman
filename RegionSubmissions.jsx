import DashboardLayout from "../../components/DashboardLayout.jsx"
import EmptyPage from "../../components/EmptyPage.jsx"

export default function RegionSubmissions() {
    return (
        <DashboardLayout role="regionManager">
            <EmptyPage title="Place submissions" subtitle="Review places submitted in your region." figma="25" />
        </DashboardLayout>
    )
}
