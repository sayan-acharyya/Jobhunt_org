import React, { useEffect } from 'react'
import Navbar from './components/shared/Navbar.jsx'
import { createBrowserRouter, RouterProvider, useNavigate } from 'react-router-dom'
import Login from './components/auth/Login.jsx'
import Signup from './components/auth/Signup.jsx'
import Home from './Pages/User/Home.jsx'
import { Toaster } from "@/components/ui/sonner"
import AboutUs from './Pages/User/AboutUs.jsx'
import Jobs from './Pages/User/Jobs.jsx'
import Browse from './Pages/User/Browse.jsx'
import Profile from './Pages/User/Profile.jsx'
import JobDescription from './Pages/User/JobDescription.jsx'
import Companies from './Pages/Admin/Companies.jsx'
import CompanyCreate from './Pages/Admin/CompanyCreate.jsx'
import { useSelector } from 'react-redux'
import ProtectedRoute from './Pages/Admin/ProtectedRoute.jsx'
import CompanySetup from './Pages/Admin/CompanySetup.jsx'
import AdminJobs from './Pages/Admin/AdminJobs.jsx'
import PostJob from './Pages/Admin/PostJob.jsx'
import EditJob from './Pages/Admin/EditJob.jsx'
import Applicants from './Pages/Admin/Applicants.jsx'


const appRouter = createBrowserRouter([
  {
    path: '/',
    element: <Home />
  },
  {
    path: '/login',
    element: <Login />
  },
  {
    path: '/signup',
    element: <Signup />
  },
  {
    path: "/aboutus",
    element: <AboutUs />
  },
  {
    path: "/jobs",
    element: <Jobs />
  },
  {
    path: "/description/:id",
    element: <JobDescription />
  },
  {
    path: "/browse",
    element: <Browse />
  },
  {
    path: "/profile",
    element: <Profile />
  },
  // admin ke liye yha se start hoga
  {
    path: "/admin/companies",
    element: <ProtectedRoute><Companies /></ProtectedRoute>
  },
  {
    path: "/admin/companies/create",
    element: <ProtectedRoute><CompanyCreate /> </ProtectedRoute>
  },
  {
    path: "/admin/companies/:id",
    element: <ProtectedRoute><CompanySetup /></ProtectedRoute>
  },
  {
    path: "/admin/jobs",
    element: <ProtectedRoute><AdminJobs /></ProtectedRoute>
  },
  {
    path: "/admin/jobs/create",
    element: <ProtectedRoute><PostJob /></ProtectedRoute>
  },
  {
    path: "/admin/jobs/:id",
    element: <ProtectedRoute><EditJob /></ProtectedRoute>
  },
  {
    path:"/admin/jobs/:id/applicants",
    element:<ProtectedRoute><Applicants/></ProtectedRoute> 
  },

])

function App() {

  return (
    <div>
      <RouterProvider router={appRouter} />
      <Toaster />
    </div>
  )
}

export default App