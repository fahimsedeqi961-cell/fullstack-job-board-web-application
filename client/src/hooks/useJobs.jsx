import { useContext } from "react";
import { JobsContext } from "../context/findJobsContext";

const useJobs = () => {
  return useContext(JobsContext);
};

export default useJobs;
