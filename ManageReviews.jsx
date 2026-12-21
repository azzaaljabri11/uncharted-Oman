import DashboardLayout from "../../components/DashboardLayout.jsx"
import EmptyPage from "../../components/EmptyPage.jsx"


export default function ManageReviews() {
    return (
        <DashboardLayout role="admin">
            <EmptyPage title="Reviews" subtitle="Approve or remove reviews." figma="28" />
        </DashboardLayout>
    )
}
