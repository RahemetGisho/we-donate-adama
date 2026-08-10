import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import { ToastProvider } from './context/ToastContext'
import ScrollToTop from './components/ScrollToTop'
import ProtectedRoute from './components/ProtectedRoute'
import PublicLayout from './layouts/PublicLayout'
import DonorLayout from './layouts/DonorLayout'
import BeneficiaryLayout from './layouts/BeneficiaryLayout'
import AdminLayout from './layouts/AdminLayout'

import Home from './pages/Home'
import About from './pages/About'
import Projects from './pages/Projects'
import ProjectDetails from './pages/ProjectDetails'
import Gallery from './pages/Gallery'
import News from './pages/News'
import NewsDetails from './pages/NewsDetails'
import Contact from './pages/Contact'
import SignIn from './pages/SignIn'
import SignUp from './pages/SignUp'

import DonorDashboard from './pages/donor/Dashboard'
import DonorProjects from './pages/donor/Projects'
import DonorDonations from './pages/donor/Donations'
import DonationDetails from './pages/donor/DonationDetails'
import DonorReceipts from './pages/donor/Receipts'
import DonorProfile from './pages/donor/Profile'
import DonorNotifications from './pages/donor/Notifications'
import DonorSettings from './pages/donor/Settings'

import BeneficiaryDashboard from './pages/beneficiary/Dashboard'
import BeneficiaryRequests from './pages/beneficiary/Requests'
import CreateRequest from './pages/beneficiary/CreateRequest'
import RequestDetails from './pages/beneficiary/RequestDetails'
import SupportStatus from './pages/beneficiary/SupportStatus'
import BeneficiaryProfile from './pages/beneficiary/Profile'
import BeneficiaryNotifications from './pages/beneficiary/Notifications'

import AdminDashboard from './pages/admin/Dashboard'
import AdminUsers from './pages/admin/Users'
import AdminBeneficiaries from './pages/admin/Beneficiaries'
import AdminRequests from './pages/admin/Requests'
import AdminDonations from './pages/admin/Donations'
import AdminDistribution from './pages/admin/Distribution'
import AdminReports from './pages/admin/Reports'
import AdminNews from './pages/admin/News'
import AdminGallery from './pages/admin/Gallery'
import AdminAuditLogs from './pages/admin/AuditLogs'
import AdminNotifications from './pages/admin/Notifications'
import AdminProfile from './pages/admin/Profile'
import AdminSettings from './pages/admin/Settings'

function HomeRedirect() {
  const { user } = useAuth()
  if (!user) return <Navigate to="/" replace />
  const home = { donor: '/donor/dashboard', beneficiary: '/beneficiary/dashboard', admin: '/admin/dashboard' }
  return <Navigate to={home[user.role] || '/'} replace />
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ToastProvider>
          <ScrollToTop />
          <Routes>
            {/* Public */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/:slug" element={<ProjectDetails />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/news" element={<News />} />
              <Route path="/news/:slug" element={<NewsDetails />} />
              <Route path="/contact" element={<Contact />} />
            </Route>

            {/* Auth */}
            <Route path="/signin" element={<SignIn />} />
            <Route path="/signup" element={<SignUp />} />

            {/* Donor */}
            <Route
              path="/donor"
              element={
                <ProtectedRoute role="donor">
                  <DonorLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to="/donor/dashboard" replace />} />
              <Route path="dashboard" element={<DonorDashboard />} />
              <Route path="projects" element={<DonorProjects />} />
              <Route path="donations" element={<DonorDonations />} />
              <Route path="donations/:id" element={<DonationDetails />} />
              <Route path="receipts" element={<DonorReceipts />} />
              <Route path="profile" element={<DonorProfile />} />
              <Route path="notifications" element={<DonorNotifications />} />
              <Route path="settings" element={<DonorSettings />} />
            </Route>

            {/* Beneficiary */}
            <Route
              path="/beneficiary"
              element={
                <ProtectedRoute role="beneficiary">
                  <BeneficiaryLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to="/beneficiary/dashboard" replace />} />
              <Route path="dashboard" element={<BeneficiaryDashboard />} />
              <Route path="requests" element={<BeneficiaryRequests />} />
              <Route path="requests/:id" element={<RequestDetails />} />
              <Route path="request/create" element={<CreateRequest />} />
              <Route path="support-status" element={<SupportStatus />} />
              <Route path="profile" element={<BeneficiaryProfile />} />
              <Route path="notifications" element={<BeneficiaryNotifications />} />
            </Route>

            {/* Admin */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute role="admin">
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to="/admin/dashboard" replace />} />
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="users" element={<AdminUsers />} />
              <Route path="beneficiaries" element={<AdminBeneficiaries />} />
              <Route path="requests" element={<AdminRequests />} />
              <Route path="donations" element={<AdminDonations />} />
              <Route path="distribution" element={<AdminDistribution />} />
              <Route path="reports" element={<AdminReports />} />
              <Route path="news" element={<AdminNews />} />
              <Route path="gallery" element={<AdminGallery />} />
              <Route path="audit-logs" element={<AdminAuditLogs />} />
              <Route path="notifications" element={<AdminNotifications />} />
              <Route path="profile" element={<AdminProfile />} />
              <Route path="settings" element={<AdminSettings />} />
            </Route>

            <Route path="/home" element={<HomeRedirect />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </ToastProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
