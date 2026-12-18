import DashboardLayout from "../../components/DashboardLayout.jsx"
import EmptyPage from "../../components/EmptyPage.jsx"

export default function SubmissionSent() {
    return (
        <DashboardLayout role="owner">
            <EmptyPage title="Destination submitted" subtitle="Your place was sent to the Region Manager." figma="22" />
        </DashboardLayout>
    )
}
