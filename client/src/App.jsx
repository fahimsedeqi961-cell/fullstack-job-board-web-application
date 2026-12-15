import { Route, Routes } from "react-router-dom";
import JobDetails from "./pages/JobDetails.jsx";
import MainLayout from "./layouts/MainLayout.jsx";
import Home from "./pages/home/Home.jsx";
import { Toaster } from "react-hot-toast";
import AuthPage from "./pages/authPage.jsx";
import FindJobs from "./pages/findJobs/FindJobs.jsx";
import JobApplication from "./pages/jobApplication/JobApplication.jsx";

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
      </Routes>
    </>
  );
}

export default App;
