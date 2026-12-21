import DashboardLayout from "../../components/DashboardLayout.jsx"
import EmptyPage from "../../components/EmptyPage.jsx"


export default function ManageUsers() {
    return (
        <DashboardLayout role="admin">
            <EmptyPage title="Users" subtitle="Manage and suspend user accounts." figma="29" />
        </DashboardLayout>
    )
}
