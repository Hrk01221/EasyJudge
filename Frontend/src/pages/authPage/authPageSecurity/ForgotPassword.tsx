import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { forgotPassword } from "../../../api/auth";
import AuthCard from "../authPageComponents/AuthCard";
import { inputCls, buttonCls, errorText } from "../authPageComponents/shared";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await forgotPassword(email);
      setMessage(res.message);
    } catch (err) {
      setError(errorText(err));
    } finally {
      setLoading(false);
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
        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            aria-label="Email"
            className={inputCls}
          />
          {error && <p className="text-xs text-red-600">{error}</p>}
          <button disabled={loading} className={buttonCls}>
            {loading ? "Sending…" : "Send reset link"}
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
