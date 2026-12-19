import { useEffect, useState, useContext } from "react";
import { FileText, Upload, UserRound, CheckCircle2 } from "lucide-react";
import { getJobSeekerProfile } from "../../api/getJobSeekerProfile.js";
import { AuthContext } from "../../context/authContext";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import zod from "zod";
import { submitApplication } from "../../api/application.js";
import toast from "react-hot-toast";

// Validation schema
const validationSchema = zod.object({
  username: zod.string().min(1, "Username is required!"),

  email: zod
    .string()
    .min(1, "Email is required!")
    .email("Please enter a valid email!"),

  phone: zod.string().optional(),

  resume: zod.preprocess(
    (value) => (value instanceof FileList ? value[0] : value),
    zod
      .instanceof(File, { message: "Please upload your resume!" })
      .refine(
        (file) => file.size <= 5 * 1024 * 1024,
        "Resume must be less than 5MB!",
      )
      .refine(
        (file) => ["application/pdf"].includes(file.type),
        "Only PDF files are allowed!",
      ),
  ),
  coverLetter: zod
    .string()
    .min(1, "Cover letter is required!")
    .max(2000, "Cover letter cannot exceed 2000 characters!"),
});

const ApplicantInfo = ({ onSaveDraftReady, jobId }) => {
  const [profile, setProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const { token } = useContext(AuthContext);

  const [isDragging, setIsDragging] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    getValues,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(validationSchema),
  });

  // eslint-disable-next-line no-unused-vars
  const { onChange, ...resumeRegister } = register("resume");

  // Handle drag-and-droping file

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    const input = document.getElementById("resume");

    const dataTransfer = new DataTransfer();
    dataTransfer.items.add(file);

    input.files = dataTransfer.files;

    setValue("resume", file, {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  // Handle the saveDraft
  const handleSaveDraft = () => {
    console.log("Function is called");
    const data = getValues();

    const draft = {
      username: data.username,
      email: data.email,
      phone: data.phone,
      coverLetter: data.coverLetter,
    };

    localStorage.setItem(`applicationDraft-${jobId}`, JSON.stringify(draft));

    reset();
    toast.success("Draft saved successfully!");
  };

  useEffect(() => {
    onSaveDraftReady(() => handleSaveDraft);
  }, [onSaveDraftReady]);

  // extract the uploaded file name ;
  const resume = watch("resume");

  // Fetch user profile whenever new access token is generated.
  useEffect(() => {
    const getProfile = async () => {
      try {
        setIsLoading(true);
        const data = await getJobSeekerProfile(token);
        setProfile(data.profile);
      } catch (err) {
        console.log("Error geting job-seeker profile", err);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    if (token) {
      getProfile();
    }
  }, [token]);

  // Restore the form data
  useEffect(() => {
    if (profile?.userId) {
      const savedDraft = localStorage.getItem(`applicationDraft-${jobId}`);

      if (savedDraft) {
        reset(JSON.parse(savedDraft));
      } else {
        reset({
          username: profile.userId.username,
          email: profile.userId.email,
          phone: profile.phone || "",
          coverLetter: "",
          resume: undefined,
        });
      }
    }
  }, [profile, jobId, reset]);

  const onSubmit = async (data) => {
    try {
      const formData = new FormData();

      formData.append("resume", data.resume);
      formData.append("coverLetter", data.coverLetter);

      await submitApplication({ jobId, token, formData });

      // Clear form data after successful application submition
      reset();

      toast.success("Application submitted successfully!");
    } catch (error) {
      console.log("Error sending application data", error);
      toast.error("Failed to submit applicatoin!");
    }
  };

  const inputClass =
    "w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500 dark:focus:ring-blue-900";

  const labelClass =
    "mb-1.5 text-sm font-semibold text-slate-700 dark:text-slate-300";

  return (
    <section className="col-span-12 min-w-0 lg:col-span-8">
      <form
        id="applicationForm"
        onSubmit={handleSubmit(onSubmit, (errors) =>
          console.log("Validation errors", errors),
        )}
      >
        {/* Applicant Information */}
        <div className="mb-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <div className="mb-7">
            <div className="flex items-center gap-2">
              <UserRound
                size={21}
                className="text-blue-600 dark:text-blue-400"
              />
              <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                Your Information
              </h2>
            </div>

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              We'll use your profile information. You can update it if needed.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="flex flex-col">
              <label htmlFor="fullName" className={labelClass}>
                Full Name
              </label>
              <input
                id="fullName"
                type="text"
                name="fullName"
                {...register("username")}
                placeholder="Ahmad"
                defaultValue={profile?.userId?.username || ""}
                className={`${inputClass} ${
                  errors.username &&
                  "border-red-400 bg-red-50/10 focus:border-red-500"
                }`}
              />
              {errors.username && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.username.message}
                </p>
              )}
            </div>

            <div className="flex flex-col">
              <label htmlFor="email" className={labelClass}>
                Email Address
              </label>
              <input
                type="email"
                {...register("email")}
                placeholder="ahmad@gmail.com"
                defaultValue={profile?.userId?.email || ""}
                className={`${inputClass} ${
                  errors.username &&
                  "border-red-400 bg-red-50/10 focus:border-red-500"
                }`}
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div className="flex flex-col sm:col-span-2">
              <label htmlFor="phone" className={labelClass}>
                Phone Number (Optional)
              </label>
              <input
                type="tel"
                {...register("phone")}
                placeholder="+93 730 167 151"
                defaultValue={profile?.userId?.phone || ""}
                className={inputClass}
              />
              {errors.phone && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.phone.message}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Application Documents */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <div className="mb-6">
            <div className="mb-3 flex items-center gap-3">
              <FileText
                size={21}
                className="text-blue-600 dark:text-blue-400"
              />
              <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                Application Documents
              </h2>
            </div>

            <h3 className="mb-1 text-base font-semibold text-slate-800 dark:text-slate-200">
              Resume Upload
            </h3>

            <p className="text-sm text-slate-500 dark:text-slate-400">
              Upload your latest resume (PDF, DOC, or DOCX, maximum 5MB).
            </p>
          </div>

          {/* Resume Upload */}
          <div className="mb-7">
            <label
              htmlFor="resume"
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={`flex cursor-pointer flex-col items-center gap-3 rounded-xl border-2 border-dashed p-8 text-center transition-colors
              ${
                isDragging
                  ? "border-blue-500 bg-blue-50 dark:bg-slate-800"
                  : "border-slate-300 hover:border-blue-500 dark:border-slate-600"
              }`}
            >
              <Upload size={27} className="text-blue-600 dark:text-blue-400" />

              <span className="font-semibold text-slate-700 dark:text-slate-200">
                Drag and drop your resume here
              </span>

              <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                Or click to browse
              </span>

              <span className="text-xs text-slate-500 dark:text-slate-400">
                PDF, DOC, or DOCX · Maximum 5MB
              </span>

              <input
                id="resume"
                type="file"
                accept=".pdf,.doc,.docx"
                className="hidden"
                {...register("resume")}
              />
            </label>

            {resume && (
              <div className="mt-3 flex items-center gap-2 rounded-lg bg-green-50 p-3 text-sm text-green-700 dark:bg-green-950/40 dark:text-green-400">
                <CheckCircle2 size={18} />
                <span className="min-w-0 truncate">{resume.name}</span>
              </div>
            )}
            {errors.resume && (
              <p className="text-red-500 text-xs mt-1">
                {errors.resume.message}
              </p>
            )}
          </div>

          {/* Cover Letter */}
          <div>
            <h3 className="mb-1 text-lg font-bold tracking-tight text-slate-900 dark:text-white">
              Cover Letter
            </h3>

            <p className="mb-3 text-sm text-slate-500 dark:text-slate-400">
              Tell us why you're a great fit for this position.
            </p>

            <textarea
              name="coverLetter"
              rows={6}
              {...register("coverLetter")}
              placeholder="Write your cover letter here..."
              className={`${inputClass} resize-y`}
            />
            {errors.coverLetter && (
              <p className="text-red-500 text-xs mt-1">
                {errors.coverLetter.message}
              </p>
            )}
          </div>
        </div>
      </form>
    </section>
  );
};

export default ApplicantInfo;
