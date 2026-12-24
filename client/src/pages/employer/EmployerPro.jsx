import { zodResolver } from "@hookform/resolvers/zod";
import {
  Upload,
  Building2,
  Trash2,
  Save,
  MapPin,
  BriefcaseBusiness,
  Globe,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

import { FaLinkedinIn, FaLightbulb } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";

import { z } from "zod";
import { AuthContext } from "../../context/authContext";
import { useContext, useEffect } from "react";
import { EmployerProContext } from "../../context/employerProfileContext";

const inputClass =
  "w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500 dark:focus:ring-blue-900";

const labelClass =
  "mb-1.5 block text-sm font-semibold text-slate-700 dark:text-slate-300";

const employerProfileSchema = z.object({
  companyName: z
    .string()
    .trim()
    .min(2, "Company name must be at least 2 characters.")
    .max(100, "Company name cannot exceed 100 characters."),

  companyWebsite: z
    .string()
    .trim()
    .url("Please enter a valid website URL.")
    .or(z.literal("")),

  industry: z.string().min(1, "Please select an industry."),

  location: z.string().min(1, "Please select your company location."),

  description: z
    .string()
    .trim()
    .min(20, "Description must be at least 20 characters.")
    .max(1000, "Description cannot exceed 1000 characters."),

  companyLogo: z
    .any()
    .optional()
    .transform((value) => {
      if (value instanceof FileList) {
        return value.length > 0 ? value[0] : undefined;
      }
      return value;
    })
    .refine(
      (file) => !file || file instanceof File,
      "Please upload a valid image.",
    )
    .refine(
      (file) => !file || file.size <= 2 * 1024 * 1024,
      "Logo must be smaller than 2 MB.",
    )
    .refine(
      (file) => !file || ["image/jpeg", "image/png"].includes(file.type),
      "Only JPG and PNG images are allowed.",
    ),
  socialLinks: z.object({
    linkedin: z.string().url().or(z.literal("")),
    businessEmail: z.string().email().or(z.literal("")),
  }),
});

const EmployerProfile = () => {
  const { token } = useContext(AuthContext);
  const {
    createProfile,
    getEmpProfile,
    updateProfile,
    deleteProfile,
    profile,
  } = useContext(EmployerProContext);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(employerProfileSchema),
    defaultValues: {
      companyName: "",
      companyWebsite: "",
      industry: "",
      location: "",
      description: "",
      socialLinks: {
        linkedin: "",
        businessEmail: "",
      },
    },
  });

  const companyLogo = watch("companyLogo");

  const selectedLogo =
    companyLogo instanceof FileList ? companyLogo[0] : companyLogo;

  const handleOnSubmit = async (data) => {
    try {
      const formData = new FormData();

      formData.append("companyName", data.companyName);
      formData.append("companyWebsite", data.companyWebsite);
      formData.append("industry", data.industry);
      formData.append("location", data.location);
      formData.append("description", data.description);
      formData.append("linkedin", data.socialLinks.linkedin || "");
      formData.append("businessEmail", data.socialLinks.businessEmail || "");

      if (data.companyLogo) {
        formData.append("companyLogo", data.companyLogo);
      }

      if (profile) {
        const profileId = profile._id || profile.id;
        await updateProfile({ formData, token, profileId });
      } else {
        await createProfile({ formData, token });
      }

      reset();

      toast.success(
        profile
          ? "Profile updated successfully!"
          : "Profile created successfully!",
      );
    } catch (error) {
      toast.error(error.message);
    }
  };

  // Get employer profile when token changes;
  useEffect(() => {
    if (token) {
      getEmpProfile({ token });
    }
  }, [token]);

  // populate react hook form when the profile is fetched
  useEffect(() => {
    if (profile) {
      console.log(profile.socialLinks.linkedin);
      console.log(profile.socialLinks.businessEmail);
      reset({
        companyName: profile.companyName || "",
        companyWebsite: profile.companyWebsite || "",
        industry: profile.industry || "",
        location: profile.location || "",
        description: profile.description || "",
        companyLogo: undefined,
        socialLinks: {
          linkedin: profile.socialLinks?.linkedin || "",
          businessEmail: profile.socialLinks?.businessEmail || "",
        },
      });
    }
  }, [profile, reset]);

  // handle deleting employer profile

  const handleOnDelete = async () => {
    try {
      const profileId = profile._id || profile.id;
      await deleteProfile({ token, profileId });
      toast.success("Profile deleted successfully");
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="w-full space-y-8">
      {/* Page Header */}
      <section>
        <div className="flex items-center gap-4">
          <div className="flex h-18 w-18 shrink-0 items-center justify-center rounded-xl bg-blue-100 dark:bg-blue-900/30">
            {profile?.companyLogo ? (
              <img
                src={`http://localhost:3000/${profile.companyLogo}`}
                alt="Company Logo"
                className="h-18 w-18 rounded-xl object-cover"
              />
            ) : (
              <Building2 size={36} className="text-blue-600" />
            )}
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-800 xl:text-3xl dark:text-white">
              Company Profile
            </h1>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Manage your company information and public profile.
            </p>
          </div>
        </div>
      </section>

      {/* Profile Content */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Left Column - Company Information */}

        <section className="space-y-6 rounded-xl border border-slate-200 dark:border-slate-700 bg-white p-5 shadow-sm md:p-6 xl:col-span-8 dark:bg-slate-950">
          <h2 className="text-xl font-bold tracking-tight text-slate-800 dark:text-white">
            Company Information
          </h2>

          {/* Company Logo */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-blue-100 dark:bg-blue-900/30">
              <Building2 size={44} className="text-blue-600" />
            </div>

            <div>
              <h3 className="mb-1 text-sm font-semibold text-slate-800 dark:text-white">
                Upload Company Logo
              </h3>

              <p className="mb-3 text-xs text-slate-400">
                Supported formats: JPG, PNG (Max 2MB)
              </p>

              <label
                htmlFor="companyLogo"
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-blue-500 px-4 py-2 text-sm font-medium text-blue-600 transition hover:bg-blue-50 dark:hover:bg-blue-900/20"
              >
                <Upload size={15} />
                Choose File
                <input
                  type="file"
                  id="companyLogo"
                  accept="image/png,image/jpeg"
                  className="sr-only"
                  {...register("companyLogo")}
                />
              </label>

              {selectedLogo && (
                <div className="mt-3 flex items-center gap-2 rounded-lg bg-green-50 p-3 text-sm text-green-700 dark:bg-green-950/40 dark:text-green-400">
                  <CheckCircle2 size={18} />
                  <span className="min-w-0 truncate">{selectedLogo.name}</span>
                </div>
              )}

              {errors.companyLogo && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.companyLogo.message}
                </p>
              )}
            </div>
          </div>

          <div className="border-t border-slate-200 dark:border-slate-700" />

          {/* Company Information Form */}
          <form
            onSubmit={handleSubmit(handleOnSubmit)}
            id="employerProfile"
            className="space-y-6"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {/* Company Name */}
              <div>
                <label htmlFor="companyName" className={labelClass}>
                  Company Name
                </label>
                <input
                  id="companyName"
                  type="text"
                  {...register("companyName")}
                  className={inputClass}
                  placeholder="Enter company name"
                />
                {errors.companyName && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.companyName.message}
                  </p>
                )}
              </div>

              {/* Website */}
              <div>
                <label htmlFor="companyWebsite" className={labelClass}>
                  Company Website
                </label>
                <input
                  id="companyWebsite"
                  type="url"
                  {...register("companyWebsite")}
                  className={inputClass}
                  placeholder="https://example.com"
                />
                {errors.companyWebsite && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.companyWebsite.message}
                  </p>
                )}
              </div>

              {/* Industry */}
              <div>
                <label htmlFor="industry" className={labelClass}>
                  Industry
                </label>
                <select
                  id="industry"
                  className={inputClass}
                  defaultValue=""
                  {...register("industry")}
                >
                  <option value="" disabled>
                    Select industry
                  </option>
                  <option value="technology">Technology</option>
                  <option value="education">Education</option>
                  <option value="marketing">Marketing</option>
                  <option value="healthcare">Healthcare</option>
                  <option value="finance">Finance</option>
                  <option value="engineering">Engineering</option>
                </select>
                {errors.industry && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.industry.message}
                  </p>
                )}
              </div>

              {/* Location */}
              <div>
                <label htmlFor="location" className={labelClass}>
                  Location
                </label>
                <select
                  id="location"
                  {...register("location")}
                  className={inputClass}
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select location
                  </option>
                  <option value="Kabul">Kabul</option>
                  <option value="Herat">Herat</option>
                  <option value="Mazar">Mazar</option>
                  <option value="Kandahar">Kandahar</option>
                  <option value="Nangarhar">Nangarhar</option>
                  <option value="Bamian">Bamian</option>
                </select>
                {errors.location && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.location.message}
                  </p>
                )}
              </div>

              {/* Company Description */}
              <div className="sm:col-span-2">
                <label htmlFor="description" className={labelClass}>
                  About the Company
                </label>
                <textarea
                  id="description"
                  {...register("description")}
                  rows={5}
                  className={`${inputClass} resize-y`}
                  placeholder="Tell candidates about your company..."
                />
                {errors.description && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.description.message}
                  </p>
                )}
              </div>
            </div>

            {/* Social Links & Contact */}
            <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
              <div>
                <h3 className="text-lg font-semibold text-slate-800 dark:text-white">
                  Social Links & Contact
                </h3>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Provide professional links and a public contact email for your
                  company.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* LinkedIn */}
                <div>
                  <label htmlFor="linkedin" className={labelClass}>
                    LinkedIn URL
                  </label>

                  <input
                    id="linkedin"
                    type="url"
                    {...register("socialLinks.linkedin")}
                    className={inputClass}
                    placeholder="https://linkedin.com/company/..."
                  />

                  {errors.socialLinks?.linkedin && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors.socialLinks.linkedin.message}
                    </p>
                  )}
                </div>

                {/* Business Email */}
                <div>
                  <label htmlFor="businessEmail" className={labelClass}>
                    Public Contact Email
                  </label>

                  <input
                    id="businessEmail"
                    type="email"
                    {...register("socialLinks.businessEmail")}
                    className={inputClass}
                    placeholder="contact@yourcompany.com"
                  />

                  {errors.socialLinks?.businessEmail && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors.socialLinks.businessEmail.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Form Actions */}
              <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-5 dark:border-slate-700">
                <button
                  type="button"
                  onClick={handleOnDelete}
                  className="mr-auto flex cursor-pointer items-center gap-2 rounded-lg border border-red-200 px-4 py-2.5 text-sm font-medium text-red-500 transition hover:bg-red-50 dark:border-red-900 dark:hover:bg-red-950/30"
                >
                  <Trash2 size={17} />
                  Delete Profile
                </button>

                <button
                  form="employerProfile"
                  type="submit"
                  className="flex cursor-pointer items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
                >
                  <Save size={17} />
                  {profile ? "Update Profile" : "Create Profile"}
                </button>
              </div>
            </div>
          </form>
        </section>

        {/* Right Column */}
        <aside className="space-y-6 xl:col-span-4">
          {/* Company Preview */}
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <h3 className="border-b border-slate-200 p-4 text-base font-semibold text-slate-800 dark:border-slate-700 dark:text-white">
              Your Company Preview
            </h3>

            <div className="p-4">
              {/* Company Details */}
              <div className="mb-4 flex items-start gap-4">
                <div className="flex h-18 w-18 shrink-0 items-center justify-center rounded-xl bg-blue-100 dark:bg-blue-900/30">
                  {profile?.companyLogo ? (
                    <img
                      src={`http://localhost:3000/${profile.companyLogo}`}
                      alt="Company Logo"
                      className="h-18 w-18 rounded-xl object-cover"
                    />
                  ) : (
                    <Building2 size={36} className="text-blue-600" />
                  )}
                </div>

                <div className="min-w-0 space-y-2">
                  <h4 className="break-words text-sm font-extrabold tracking-tight text-slate-800 dark:text-white">
                    {profile?.companyName || "Compnay Name"}
                  </h4>

                  <p className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <BriefcaseBusiness size={15} />
                    {profile?.industry || "Industry"}
                  </p>

                  <p className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <MapPin size={15} />
                    {profile?.location || "Location"} ,Afghanistan
                  </p>
                </div>
              </div>

              {/* Description */}
              <p className="mb-5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {profile?.description || "Description"}
              </p>

              <div className="border-t border-slate-200 pt-4 dark:border-slate-700">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Connect with us
                </p>

                {/* Social Links */}
                <div className="flex items-center gap-3">
                  <a
                    href={profile?.companyWebsite}
                    target="blanck"
                    rel="noopener noreferrer"
                    aria-label="Company website"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 text-blue-600 transition hover:bg-blue-100 dark:bg-blue-900/30"
                  >
                    <Globe size={17} />
                  </a>

                  <a
                    href={profile?.socialLinks?.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 text-blue-600 transition hover:bg-blue-100 dark:bg-blue-900/30"
                  >
                    <FaLinkedinIn size={16} />
                  </a>

                  <a
                    href={`mailto:${profile?.socialLinks?.businessEmail}`}
                    aria-label="External company profile"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 text-blue-600 transition hover:bg-blue-100 dark:bg-blue-900/30"
                  >
                    <FiExternalLink size={17} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Helpful Tips */}
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-900 dark:bg-amber-950/30">
            <div className="mb-2 flex items-center gap-2">
              <FaLightbulb size={20} className="text-amber-500" />

              <h3 className="font-bold text-slate-900 dark:text-amber-100">
                Need Help?
              </h3>
            </div>

            <div className="pl-7">
              <p className="mb-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                Keep your profile up to date to improve visibility and attract
                better candidates.
              </p>

              <a
                href="#"
                className="group inline-flex items-center gap-1 text-sm font-medium text-blue-600"
              >
                Learn more
                <ArrowRight
                  size={14}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default EmployerProfile;
