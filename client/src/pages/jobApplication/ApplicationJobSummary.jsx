import {
  BriefcaseBusiness,
  MapPin,
  DollarSign,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

const ApplicationJobSummary = ({ job, jobId }) => {
  const navigate = useNavigate();

  const jobInfo = [
    { icon: MapPin, text: job.location },
    { icon: BriefcaseBusiness, text: "Full-time" },
    { icon: DollarSign, text: job.salary },
  ];

  return (
    <aside className="col-span-12 lg:col-span-4 min-w-0">
      {/* Job Summary Card */}
      <div
        className="mb-6 flex flex-col rounded-xl border border-slate-200
        bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900"
      >
        {/* Card Header */}
        <div className="mb-6 flex items-center gap-3">
          <BriefcaseBusiness
            size={24}
            className="text-blue-600 dark:text-blue-400"
          />
          <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            Job Summary
          </h3>
        </div>

        {/* Company Information */}
        <div
          className="flex items-center gap-3 border-b border-slate-200 pb-5
          dark:border-slate-700"
        >
          <div
            className="flex h-14 w-14 shrink-0 items-center justify-center
            rounded-xl bg-blue-50 text-xl font-bold text-blue-600
            dark:bg-blue-950 dark:text-blue-400"
          >
            {job?.company?.charAt(0) ||
              job?.employer?.companyName?.charAt(0) ||
              "C"}
          </div>

          <div className="min-w-0">
            <h4 className="font-bold tracking-tight text-slate-800 dark:text-white">
              {job?.employer?.companyName || "TechCorp"}
            </h4>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Innovating tomorrow
            </p>
          </div>
        </div>

        {/* Job Information */}
        <div
          className="space-y-4 border-b border-slate-200 py-5
          dark:border-slate-700"
        >
          <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            {job?.title || "Position Title"}
          </h2>

          <div className="space-y-3">
            {jobInfo.map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.text} className="flex items-center gap-3">
                  <Icon
                    size={19}
                    className="shrink-0 text-blue-600 dark:text-blue-400"
                  />
                  <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
                    {item.text}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Job Description */}
        <div className="pt-5">
          <h4 className="mb-2 text-lg font-bold tracking-tight text-slate-900 dark:text-white">
            Job Description
          </h4>

          <p className="mb-5 text-sm leading-6 text-slate-600 dark:text-slate-300">
            {job?.description ||
              "No description provided for this job opening."}
          </p>

          <button
            type="button"
            onClick={() => navigate(`/jobs/${jobId}`)}
            className="group inline-flex items-center gap-2 rounded-lg border
              border-blue-200 px-4 py-2 text-sm font-semibold text-blue-600
              transition-colors hover:bg-blue-50
              dark:border-blue-800 dark:text-blue-400 dark:hover:bg-slate-800"
          >
            View full details
            <ArrowRight
              size={15}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </button>
        </div>
      </div>

      {/* Security Notice */}
      <div
        className="flex items-start gap-3 rounded-xl border border-blue-200
        bg-blue-50 p-4 dark:border-blue-900 dark:bg-blue-950/40"
      >
        <ShieldCheck
          size={26}
          className="mt-0.5 shrink-0 text-blue-600 dark:text-blue-400"
        />

        <div>
          <h4 className="mb-1 text-sm font-bold text-slate-900 dark:text-white">
            Your information is secure
          </h4>

          <p className="text-sm leading-5 text-slate-600 dark:text-slate-300">
            Your personal information is protected and handled securely.
          </p>
        </div>
      </div>
    </aside>
  );
};

export default ApplicationJobSummary;
