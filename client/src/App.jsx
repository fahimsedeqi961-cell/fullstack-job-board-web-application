import { Route, Routes } from "react-router-dom";
import JobDetails from "./pages/JobDetails.jsx";
import MainLayout from "./layouts/MainLayout.jsx";
import Home from "./pages/home/Home.jsx";
import { Toaster } from "react-hot-toast";
import AuthPage from "./pages/authPage.jsx";
import FindJobs from "./pages/findJobs/FindJobs.jsx";
import JobApplication from "./pages/jobApplication/JobApplication.jsx";
import EmployerDashboard from "./pages/employer/EmployerDashboard.jsx";
import EmployerPro from "./pages/employer/EmployerPro.jsx";
import EmployerLayout from "./layouts/EmployerLayout.jsx";

function App() {
  return (
    <>
      <Toaster position="top-right" />
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="/findjobs" element={<FindJobs />} />
          <Route path="/jobs/:id" element={<JobDetails />} />
          <Route path="/login" element={<AuthPage />} />
          <Route path="/jobs/:jobId/apply" element={<JobApplication />} />
        </Route>

        <Route path="/employer" element={<EmployerLayout />}>
          <Route path="dashboard" element={<EmployerDashboard />} />
          <Route path="profile" element={<EmployerPro />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
