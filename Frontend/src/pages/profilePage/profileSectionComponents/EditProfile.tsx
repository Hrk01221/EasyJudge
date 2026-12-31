import { useEffect } from "react";
import { useAuth } from "../../../context/AuthContext";
import { useProfile } from "../../../hooks/useProfile";
import { useForm } from "react-hook-form";
import { UserRound, Sparkles } from "lucide-react";
import { useUpdateProfile } from "../../../hooks/useUpdateProfile";

interface ProfileFormData {
  full_name: string;
  location: string;
  institution: string;
  description: string;
}

const EditProfile = () => {
  const { data: profile } = useProfile();
  const { user } = useAuth();

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ProfileFormData>({
    defaultValues: {
      full_name: "",
      location: "",
      institution: "",
      description: "",
    },
  });

  const username = user?.username || "Anonymous";

  // Update form when asynchronous profile data arrives
  useEffect(() => {
    if (profile) {
      reset({
        full_name: profile.full_name || "",
        location: profile.location || "",
        institution: profile.institution || "",
        description: profile.description || "",
      });
    }
  }, [profile, reset]);

  const full_name = watch("full_name") || "";
  const location = watch("location") || "";
  const institution = watch("institution") || "";
  const description = watch("description") || "";

  const wordCount = (value: string) =>
    value.trim() ? value.trim().length : 0;

  const completedFields = [
    full_name,
    location,
    institution,
    description,
  ].filter((value) => value.trim().length > 0).length;

  const completion = Math.round((completedFields / 4) * 100);

  const updateProfile = useUpdateProfile();

  const onSubmit = async (data: ProfileFormData) => {
    try {
      await updateProfile.mutateAsync(data);
    } catch (error) {
      console.error("Failed to update profile:", error);
    }
  };

  return (
    <div className="mt-4">
      <h1 className="text-xl font-bold">Edit Profile</h1>
      <p className="text-sm text-gray-500 mt-1">
        Manage your public profile information.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.7fr)_minmax(280px,1fr)] gap-5 mt-5 items-start">
        {/* LEFT: EDIT FORM */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5 border border-gray-200 px-4 py-5 rounded-lg"
        >
          {/* Username */}
          <div>
            <label className="mb-2 block text-sm font-medium">Username</label>
            <input
              type="text"
              readOnly
              placeholder={username}
              className="w-full rounded-lg border border-gray-300 px-4 py-2 placeholder:text-black text-sm tracking-wider cursor-not-allowed outline-none placeholder:font-bold"
            />
          </div>

          {/* Full Name */}
          <div>
            <label className="mb-2 block text-sm font-medium">Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              {...register("full_name", {
                validate: (value) =>
                  wordCount(value) <= 30 || "Full name cannot exceed 30 words",
              })}
              className="w-full rounded-lg border border-gray-300 px-4 py-2 bg-transparent outline-none focus:border-red-500 text-sm"
            />

            <div className="flex justify-between px-1 mt-1">
              {errors.full_name ? (
                <p className="text-xs text-red-500">
                  {errors.full_name.message}
                </p>
              ) : (
                <span className="text-xs text-gray-500">Maximum 30 words</span>
              )}

              <span className="text-xs text-gray-500">
                {wordCount(full_name)}/30
              </span>
            </div>
          </div>

          {/* Location and Institution */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="mb-2 block text-sm font-medium">Location</label>
              <input
                type="text"
                placeholder="e.g. Dhaka, Bangladesh"
                maxLength={20}
                {...register("location", {
                  maxLength: {
                    value: 20,
                    message: "Maximum 20 characters",
                  },
                })}
                className="w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2 outline-none focus:border-red-500 text-sm"
              />
              {errors.location && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.location.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Institution
                <span className="text-gray-400 text-xs ml-1">
                  (abbreviation)
                </span>
              </label>
              <input
                type="text"
                placeholder="e.g. AUST"
                maxLength={7}
                {...register("institution", {
                  maxLength: {
                    value: 7,
                    message: "Maximum 7 characters",
                  },
                })}
                className="w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2 outline-none focus:border-red-500 text-sm"
              />
              {errors.institution && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.institution.message}
                </p>
              )}
            </div>
          </div>

          {/* Description */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="text-sm font-medium">Description</label>
              <span className="text-xs text-gray-400">
                {wordCount(description)}/200 words
              </span>
            </div>

            <textarea
              rows={5}
              placeholder="Tell us something about yourself..."
              {...register("description", {
                validate: (value) =>
                  wordCount(value) <= 200 ||
                  "Description cannot exceed 200 words",
              })}
              className="w-full resize-none rounded-lg border border-gray-300 bg-transparent text-sm px-4 py-2 outline-none focus:border-red-500"
            />

            {errors.description && (
              <p className="mt-1 text-xs text-red-500">
                {errors.description.message}
              </p>
            )}
          </div>

          {updateProfile.isError && (
            <p className="text-xs text-red-600 text-end">
              Failed to update profile. Please try again.
            </p>
          )}

          {updateProfile.isSuccess && (
            <p className="text-xs text-green-600 text-end">
              Profile updated successfully!
            </p>
          )}

          {/* Submit */}
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isSubmitting || updateProfile.isPending}
              className="rounded-lg bg-red-600 px-6 py-2.5 font-medium text-white transition hover:bg-red-700 cursor-pointer disabled:opacity-50 text-sm"
            >
              {updateProfile.isPending ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>

        {/* RIGHT: SIDEBAR */}
        <aside className="space-y-4 lg:sticky lg:top-5">
          {/* Profile Completion */}
          <div className="border border-gray-200 rounded-lg p-5">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles size={17} className="text-red-500" />
              <h2 className="font-semibold text-sm">Profile Completion</h2>
            </div>

            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-gray-500">
                {completedFields} of 4 fields completed
              </span>
              <span className="text-sm font-bold">{completion}%</span>
            </div>

            <div className="h-1.5 rounded-full bg-gray-100 overflow-hidden">
              <div
                className="h-full bg-red-500 rounded-full transition-all duration-300"
                style={{ width: `${completion}%` }}
              />
            </div>

            <div className="mt-4 space-y-2">
              {[
                ["Full Name", full_name],
                ["Location", location],
                ["Institution", institution],
                ["Description", description],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-center justify-between text-xs"
                >
                  <span className="text-gray-500">{label}</span>
                  {value.trim() ? (
                    <span className="text-green-600 font-medium">✔</span>
                  ) : (
                    <span className="text-red-600">X</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Profile Tip */}
          <div className="rounded-lg bg-orange-50 border border-orange-100 p-4">
            <div className="flex items-center gap-2 mb-2">
              <UserRound size={16} className="text-red-600" />
              <h2 className="font-semibold text-sm text-red-900">
                Profile Tip
              </h2>
            </div>
            <p className="text-xs leading-relaxed text-red-800">
              Add your institution and location to help other competitive
              programmers recognize and connect with you.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default EditProfile;
