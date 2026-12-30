import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { resetPassword, verifyResetToken } from "../../../api/auth";
import { useAuth } from "../../../context/AuthContext";
import AuthCard from "../authPageComponents/AuthCard";
import {
  inputCls,
  buttonCls,
  passwordError,
  errorText,
} from "../authPageComponents/shared";

type ResetPasswordValues = {
  password: string;
  confirm: string;
};

const ResetPassword = () => {
  const [params] = useSearchParams();
  const token = params.get("token") ?? "";
  const navigate = useNavigate();
  const { logout } = useAuth();

  const [status, setStatus] = useState<"checking" | "valid" | "invalid">(
    "checking",
  );
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordValues>({
    defaultValues: { password: "", confirm: "" },
  });

  const error = (errors.password ?? errors.confirm ?? errors.root)?.message;

  useEffect(() => {
    verifyResetToken(token)
      .then(() => setStatus("valid"))
      .catch(() => setStatus("invalid"));
  }, [token]);

  const onSubmit = async ({ password }: ResetPasswordValues) => {
    try {
      await resetPassword(token, password);
    } catch (err) {
      setError("root", { message: errorText(err) });
      return;
    }
    // the password is already changed, so a failed logout shouldn't block this
    await Promise.resolve(logout()).catch(() => {});
    navigate("/sign-in", { replace: true });
  };

  return (
    <AuthCard
      title="Reset password"
      desc="Set a new password to regain access to your EasyJudge account."
    >
      {status === "checking" && (
        <p className="text-sm text-gray-500">Checking link…</p>
      )}

      {status === "invalid" && (
        <p className="text-sm text-gray-600">
          This link is invalid or expired.{" "}
          <Link to="/forgot-password" className="text-red-500 hover:underline">
            Get a new one
          </Link>
        </p>
      )}

      {status === "valid" && (
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="space-y-3"
        >
          {/* one toggle controls both fields */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="New password"
              aria-label="New password"
              aria-invalid={!!errors.password}
              {...register("password", {
                required: "New password is required",
                deps: ["confirm"],
              })}
              className={`${inputCls} pr-10`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              aria-label={showPassword ? "Hide passwords" : "Show passwords"}
              className="cursor-pointer absolute inset-y-0 right-0 px-3 text-gray-400 hover:text-gray-600"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>
          <input
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            placeholder="Confirm password"
            aria-label="Confirm password"
            aria-invalid={!!errors.confirm}
            {...register("confirm", {
              required: "Please confirm your password",
              validate: (confirm, values) =>
                passwordError(values.password, confirm) || true,
            })}
            className={inputCls}
          />
          {error && (
            <p role="alert" className="text-xs text-red-600">
              {error}
            </p>
          )}
          <button disabled={isSubmitting} className={buttonCls}>
            {isSubmitting ? "Saving…" : "Reset password"}
          </button>
        </form>
      )}
    </AuthCard>
  );
};

export default ResetPassword;