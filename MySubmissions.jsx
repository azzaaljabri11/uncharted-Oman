import DashboardLayout from "../../components/DashboardLayout.jsx"
import EmptyPage from "../../components/EmptyPage.jsx"

export default function MySubmissions() {
    return (
        <DashboardLayout role="owner">
            <EmptyPage title="My submissions" subtitle="See the status of every place you submitted." figma="23" />
        </DashboardLayout>
    )
}
