import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { forgotPassword } from "../../../api/auth";
import AuthCard from "../authPageComponents/AuthCard";
import { inputCls, buttonCls, errorText } from "../authPageComponents/shared";

type ForgotPasswordValues = {
  email: string;
};

const ForgotPassword = () => {
  const [message, setMessage] = useState("");

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordValues>({
    defaultValues: { email: "" },
  });

  const error = (errors.email ?? errors.root)?.message;

  const onSubmit = async ({ email }: ForgotPasswordValues) => {
    try {
      const res = await forgotPassword(email);
      setMessage(res.message);
    } catch (err) {
      setError("root", { message: errorText(err) });
    }
  };

  return (
    <AuthCard
      title="Forgot password"
      desc="Enter your registered email address and we'll send you a link to reset your password."
    >
      {message ? (
        <p className="text-sm text-gray-600">{message}</p>
      ) : (
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="space-y-3"
        >
          <input
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-label="Email"
            aria-invalid={!!errors.email}
            {...register("email", {
              setValueAs: (v: string) => v.trim(),
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Enter a valid email address",
              },
            })}
            className={inputCls}
          />
          {error && (
            <p role="alert" className="text-xs text-red-600">
              {error}
            </p>
          )}
          <button disabled={isSubmitting} className={buttonCls}>
            {isSubmitting ? "Sending…" : "Send reset link"}
          </button>
        </form>
      )}
      <Link
        to="/sign-in"
        className="mt-4 block text-center text-sm text-gray-600 hover:text-red-500"
      >
        Back to sign in
      </Link>
    </AuthCard>
  );
};

export default ForgotPassword;