import { useParams } from "react-router-dom";
import { ArrowLeft, Save, Send } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ApplicationJobSummary from "./ApplicationJobSummary";
import ApplicantInfo from "./ApplicantInfo";
import { useEffect, useState } from "react";
import { getJobById } from "../../api/getJobById";

const steps = [
  { num: 1, text: "Job & Applicant" },
  { num: 2, text: "Review" },
  { num: 3, text: "Submit" },
];

const currentStep = 1;

const JobApplication = () => {
  const { jobId } = useParams();
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(false);
  const [saveDraftHandler, setSaveDrafthandler] = useState(null);

  useEffect(() => {
    const fetchJobById = async () => {
      try {
        setIsLoading(true);
        const data = await getJobById(jobId);
        setJob(data.job);
      } catch (err) {
        console.log("Error loading job..", err);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchJobById();
  }, [jobId]);

  // Loading state handler
  if (isLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p className="text-slate-600 dark:text-slate-300">
          Loading job details...
        </p>
      </div>
    );
  }

  // Error state handler
  if (error || !job) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3">
        <p className="font-semibold text-red-600">
          {error || "Job not found."}
        </p>

        <button
          onClick={() => navigate("/findjobs")}
          className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          Browse Jobs
        </button>
      </div>
    );
  }

  return (
    // Job application top header
    <section className="bg-slate-50 py-12 sm:py-16 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          {/* Heading */}
          <div>
            <button
              type="button"
              onClick={() => navigate(`/jobs/${jobId}`)}
              className="group mb-5 inline-flex items-center gap-2 text-sm font-semibold
            text-blue-600 transition-colors hover:text-blue-700
            dark:text-blue-400 dark:hover:text-blue-300"
            >
              <ArrowLeft
                size={16}
                className="transition-transform duration-300 group-hover:-translate-x-1"
              />
              Back to Job Details
            </button>

            <h1
              className="mb-2 text-3xl font-extrabold tracking-tight text-slate-900
              sm:text-4xl dark:text-white"
            >
              Job Application
            </h1>

            <p className="text-sm font-medium text-slate-500 sm:text-base dark:text-slate-400">
              Complete the form below to apply for this job.
            </p>
          </div>

          {/* Progress Steps */}
          <div className="flex w-full max-w-[460px] shrink-0 items-start self-center lg:self-auto">
            {steps.map((step, index) => {
              const isActive = step.num <= currentStep;
              const isLast = index === steps.length - 1;

              return (
                <div
                  key={step.num}
                  className={`relative flex flex-1 flex-col items-center ${
                    !isLast
                      ? "after:absolute after:left-1/2 after:top-[18px] after:h-0.5 after:w-full after:bg-slate-300 dark:after:bg-slate-700"
                      : ""
                  }`}
                >
                  {/* Step Circle */}
                  <div
                    className={`z-10 flex h-9 w-9 items-center justify-center
                     rounded-full font-semibold text-white transition-colors
                  ${
                    isActive ? "bg-blue-600" : "bg-slate-400 dark:bg-slate-600"
                  }`}
                  >
                    {step.num}
                  </div>

                  {/* Step Label */}
                  <p
                    className={`mt-2 whitespace-nowrap text-xs font-semibold sm:text-sm
                  ${
                    isActive
                      ? "text-blue-600 dark:text-blue-400"
                      : "text-slate-500 dark:text-slate-400"
                  }`}
                  >
                    {step.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Main page content */}
        <div className="mb-8">
          <div className="grid grid-cols-12 gap-8  mt-12">
            <ApplicationJobSummary job={job} jobId={jobId} />
            <ApplicantInfo
              jobId={jobId}
              onSaveDraftReady={setSaveDrafthandler}
            />
          </div>
        </div>

        {/* Bottom section the submit button */}
        <div
          className="mt-8 flex flex-col gap-5 rounded-xl border border-slate-200
        bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between
        dark:border-slate-700 dark:bg-slate-900"
        >
          {/* Left side */}
          <div className="flex items-start gap-3">
            <Send
              size={22}
              className="mt-1 shrink-0 text-blue-600 dark:text-blue-400"
            />

            <div>
              <h3 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                Ready to Apply?
              </h3>

              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Review your information and submit your application when you're
                ready.
              </p>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={saveDraftHandler}
              disabled={!saveDraftHandler}
              className="inline-flex items-center justify-center gap-2 rounded-lg
              border border-blue-200 bg-white px-4 py-2.5 text-sm font-semibold
              text-blue-600 transition-colors hover:bg-blue-50
              dark:border-blue-800 dark:bg-slate-900 dark:text-blue-400
              dark:hover:bg-slate-800"
            >
              <Save size={18} />
              Save Draft
            </button>

            <button
              type="submit"
              form="applicationForm"
              className="inline-flex items-center justify-center gap-2 rounded-lg
              bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white
              transition-colors hover:bg-blue-700"
            >
              <Send size={18} />
              Submit Application
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JobApplication;
