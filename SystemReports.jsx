import DashboardLayout from "../../components/DashboardLayout.jsx"
import EmptyPage from "../../components/EmptyPage.jsx"


export default function SystemReports() {
    return (
        <DashboardLayout role="admin">
            <EmptyPage title="System reports" subtitle="Reports about the whole system." figma="30" />
        </DashboardLayout>
    )
}
