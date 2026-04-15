import { createBrowserRouter, Navigate } from 'react-router';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { JobSeekerDashboard } from './pages/JobSeekerDashboard';
import { EmployerDashboard } from './pages/EmployerDashboard';
import { AdminDashboard } from './pages/AdminDashboard';
import { JobSearch } from './pages/JobSearch';
import { JobDetails } from './pages/JobDetails';
import { ProfilePage } from './pages/ProfilePage';
import { MyApplications } from './pages/MyApplications';
import { PostJob } from './pages/PostJob';
import { ViewApplicants } from './pages/ViewApplicants';
import { NotFound } from './pages/NotFound';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: LandingPage,
  },
  {
    path: '/login',
    Component: LoginPage,
  },
  {
    path: '/register',
    Component: RegisterPage,
  },
  {
    path: '/jobseeker/dashboard',
    Component: JobSeekerDashboard,
  },
  {
    path: '/jobseeker/jobs',
    Component: JobSearch,
  },
  {
    path: '/jobseeker/jobs/:id',
    Component: JobDetails,
  },
  {
    path: '/jobseeker/profile',
    Component: ProfilePage,
  },
  {
    path: '/jobseeker/applications',
    Component: MyApplications,
  },
  {
    path: '/employer/dashboard',
    Component: EmployerDashboard,
  },
  {
    path: '/employer/post-job',
    Component: PostJob,
  },
  {
    path: '/employer/applicants/:jobId',
    Component: ViewApplicants,
  },
  {
    path: '/employer/profile',
    Component: ProfilePage,
  },
  {
    path: '/admin/dashboard',
    Component: AdminDashboard,
  },
  {
    path: '*',
    Component: NotFound,
  },
]);
