import "bootstrap/dist/css/bootstrap.css"
import "./App.css"
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom"
import Navbar from "./components/Navbar.jsx"
import ProtectedRoute from "./components/ProtectedRoute.jsx"

// Public pages
import Home from "./pages/public/Home.jsx"
import AboutUs from "./pages/public/AboutUs.jsx"
import Explore from "./pages/public/Explore.jsx"
import PlaceDetails from "./pages/public/PlaceDetails.jsx"
import MapPage from "./pages/public/MapPage.jsx"
import Unauthorized from "./pages/public/Unauthorized.jsx"
import NotFound from "./pages/public/NotFound.jsx"

// Sign in / Sign up / Reset password
import Login from "./pages/auth/Login.jsx"
import Register from "./pages/auth/Register.jsx"
import ResetPassword from "./pages/auth/ResetPassword.jsx"
import NewPassword from "./pages/auth/NewPassword.jsx"
import ResetDone from "./pages/auth/ResetDone.jsx"

// Regular User
import Profile from "./pages/user/Profile.jsx"
import AccountSettings from "./pages/user/AccountSettings.jsx"
import EditProfile from "./pages/user/EditProfile.jsx"
import WriteReview from "./pages/user/WriteReview.jsx"
import ReviewSubmitted from "./pages/user/ReviewSubmitted.jsx"

// Place Owner
import OwnerDashboard from "./pages/owner/OwnerDashboard.jsx"
import SubmitDestination from "./pages/owner/SubmitDestination.jsx"
import SubmissionSent from "./pages/owner/SubmissionSent.jsx"
import MySubmissions from "./pages/owner/MySubmissions.jsx"
import OwnerReviews from "./pages/owner/OwnerReviews.jsx"
import OwnerProfile from "./pages/owner/OwnerProfile.jsx"

// Region Manager
import RegionManagerDashboard from "./pages/regionManager/RegionManagerDashboard.jsx"
import RegionSubmissions from "./pages/regionManager/RegionSubmissions.jsx"
import RegionReports from "./pages/regionManager/RegionReports.jsx"

// Admin
import AdminDashboard from "./pages/admin/AdminDashboard.jsx"
import ManageReviews from "./pages/admin/ManageReviews.jsx"
import ManageUsers from "./pages/admin/ManageUsers.jsx"
import SystemReports from "./pages/admin/SystemReports.jsx"

// Sign in, Sign up and Reset password pages have no navbar (same as Figma)
const noNavbarPages = ["/login", "/register", "/reset-password", "/reset-password/new", "/reset-password/done"]

function Layout() {
  const location = useLocation()
  const showNavbar = !noNavbarPages.includes(location.pathname)

  const loggedIn = ["user", "owner", "regionManager", "admin"]

  return (
    <>
      {showNavbar && <Navbar />}

      <Routes>
        {/* Everyone */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/place/:id" element={<PlaceDetails />} />
        <Route path="/map" element={<MapPage />} />
        <Route path="/unauthorized" element={<Unauthorized />} />

        {/* Sign in / Sign up / Reset password */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/reset-password/new" element={<NewPassword />} />
        <Route path="/reset-password/done" element={<ResetDone />} />

        {/* Regular User */}
        <Route path="/profile" element={<ProtectedRoute roles={["user"]}><Profile /></ProtectedRoute>} />
        <Route path="/settings" element={<ProtectedRoute roles={loggedIn}><AccountSettings /></ProtectedRoute>} />
        <Route path="/edit-profile" element={<ProtectedRoute roles={["user"]}><EditProfile /></ProtectedRoute>} />
        <Route path="/place/:id/review" element={<ProtectedRoute roles={["user", "owner"]}><WriteReview /></ProtectedRoute>} />
        <Route path="/review-submitted" element={<ProtectedRoute roles={["user", "owner"]}><ReviewSubmitted /></ProtectedRoute>} />

        {/* Place Owner */}
        <Route path="/owner" element={<ProtectedRoute roles={["owner"]}><OwnerDashboard /></ProtectedRoute>} />
        <Route path="/owner/submit" element={<ProtectedRoute roles={["owner"]}><SubmitDestination /></ProtectedRoute>} />
        <Route path="/owner/submitted" element={<ProtectedRoute roles={["owner"]}><SubmissionSent /></ProtectedRoute>} />
        <Route path="/owner/submissions" element={<ProtectedRoute roles={["owner"]}><MySubmissions /></ProtectedRoute>} />
        <Route path="/owner/reviews" element={<ProtectedRoute roles={["owner"]}><OwnerReviews /></ProtectedRoute>} />
        <Route path="/owner/profile" element={<ProtectedRoute roles={["owner"]}><OwnerProfile /></ProtectedRoute>} />

        {/* Region Manager */}
        <Route path="/regionManager" element={<ProtectedRoute roles={["regionManager"]}><RegionManagerDashboard /></ProtectedRoute>} />
        <Route path="/regionManager/submissions" element={<ProtectedRoute roles={["regionManager"]}><RegionSubmissions /></ProtectedRoute>} />
        <Route path="/regionManager/reports" element={<ProtectedRoute roles={["regionManager"]}><RegionReports /></ProtectedRoute>} />

        {/* Admin */}
        <Route path="/admin" element={<ProtectedRoute roles={["admin"]}><AdminDashboard /></ProtectedRoute>} />
        <Route path="/admin/reviews" element={<ProtectedRoute roles={["admin"]}><ManageReviews /></ProtectedRoute>} />
        <Route path="/admin/users" element={<ProtectedRoute roles={["admin"]}><ManageUsers /></ProtectedRoute>} />
        <Route path="/admin/reports" element={<ProtectedRoute roles={["admin"]}><SystemReports /></ProtectedRoute>} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  )
}

export default App
