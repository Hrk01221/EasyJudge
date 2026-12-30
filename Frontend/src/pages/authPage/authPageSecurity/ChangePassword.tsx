import { useState } from "react";
import { useForm, type RegisterOptions } from "react-hook-form";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { changePassword } from "../../../api/auth";
import AuthCard from "../authPageComponents/AuthCard";
import {
  inputCls,
  buttonCls,
  passwordError,
  errorText,
} from "../authPageComponents/shared";

type ChangePasswordValues = {
  current: string;
  next: string;
  confirm: string;
};

const hidden = { current: false, next: false };

const fields = [
  { key: "current", label: "Current password", auto: "current-password" },
  { key: "next", label: "New password", auto: "new-password" },
  { key: "confirm", label: "Confirm new password", auto: "new-password" },
] as const;

const ChangePassword = () => {
  const [visible, setVisible] = useState(hidden);
  const [message, setMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ChangePasswordValues>({
    defaultValues: { current: "", next: "", confirm: "" },
  });

  // one message at a time, in field order
  const error = (
    errors.current ??
    errors.next ??
    errors.confirm ??
    errors.root
  )?.message;

  const rules: {
    [K in keyof ChangePasswordValues]: RegisterOptions<ChangePasswordValues, K>;
  } = {
    current: { required: "Current password is required" },
    // editing the new password re-checks "confirm"
    next: { required: "New password is required", deps: ["confirm"] },
    confirm: {
      required: "Please confirm your new password",
      validate: (confirm, values) =>
        passwordError(values.next, confirm) || true,
    },
  };

  const onSubmit = async ({ current, next }: ChangePasswordValues) => {
    setMessage("");
    try {
      const res = await changePassword(current, next);
      setMessage(res.message);
      reset();
      setVisible(hidden);
    } catch (err) {
      setError("root", { message: errorText(err) });
    }
  };

  return (
    <AuthCard
      title="Change password"
      desc="Enter your new password below to securely update your account password."
    >
      <form
        onSubmit={handleSubmit(onSubmit, () => setMessage(""))}
        noValidate
        className="space-y-3"
      >
        {fields.map((f) => {
          // "confirm" follows the "new password" toggle and has no button of its own
          const group = f.key === "current" ? "current" : "next";
          const show = visible[group];
          const target =
            group === "current" ? "current password" : "new passwords";
          return (
            <div key={f.key} className="relative">
              <input
                type={show ? "text" : "password"}
                autoComplete={f.auto}
                placeholder={f.label}
                aria-label={f.label}
                aria-invalid={!!errors[f.key]}
                {...register(f.key, rules[f.key])}
                className={`${inputCls} pr-10`}
              />
              {f.key !== "confirm" && (
                <button
                  type="button"
                  onClick={() => setVisible({ ...visible, [group]: !show })}
                  aria-label={`${show ? "Hide" : "Show"} ${target}`}
                  className="cursor-pointer absolute inset-y-0 right-0 px-3 text-gray-400 hover:text-gray-600"
                >
                  {show ? <FaEyeSlash /> : <FaEye />}
                </button>
              )}
            </div>
          );
        })}
        {error && (
          <p role="alert" className="text-xs text-red-600">
            {error}
          </p>
        )}
        {message && <p className="text-xs text-green-600">{message}</p>}
        <button disabled={isSubmitting} className={`${buttonCls} mt-4`}>
          {isSubmitting ? "Saving…" : "Change password"}
        </button>
      </form>
    </AuthCard>
  );
};

export default ChangePassword;