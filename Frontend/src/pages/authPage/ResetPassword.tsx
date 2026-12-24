import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { resetPassword, verifyResetToken } from "../../api/auth";
import { useAuth } from "../../context/AuthContext";
import AuthCard from "./AuthCard";
import { inputCls, buttonCls, passwordError, errorText } from "./shared";

const ResetPassword = () => {
  const [params] = useSearchParams();
  const token = params.get("token") ?? "";
  const navigate = useNavigate();
  const { logout } = useAuth();

  const [status, setStatus] = useState<"checking" | "valid" | "invalid">("checking");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    verifyResetToken(token)
      .then(() => setStatus("valid"))
      .catch(() => setStatus("invalid"));
  }, [token]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const invalid = passwordError(password, confirm);
    if (invalid) return setError(invalid);

    setError("");
    setLoading(true);
    try {
      await resetPassword(token, password);
      await logout(); // clear any old session cookies
      navigate("/sign-in", { replace: true });
    } catch (err) {
      setError(errorText(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthCard title="Reset password">
      {status === "checking" && <p className="text-sm text-gray-500">Checking link…</p>}

      {status === "invalid" && (
        <p className="text-sm text-gray-600">
          This link is invalid or expired.{" "}
          <Link to="/forgot-password" className="text-red-500 hover:underline">Get a new one</Link>
        </p>
      )}

      {status === "valid" && (
        <form onSubmit={handleSubmit} className="space-y-3">
          <input type="password" autoComplete="new-password" required value={password}
            onChange={(e) => setPassword(e.target.value)} placeholder="New password"
            aria-label="New password" className={inputCls} />
          <input type="password" autoComplete="new-password" required value={confirm}
            onChange={(e) => setConfirm(e.target.value)} placeholder="Confirm password"
            aria-label="Confirm password" className={inputCls} />
          {error && <p className="text-xs text-red-600">{error}</p>}
          <button disabled={loading} className={buttonCls}>
            {loading ? "Saving…" : "Reset password"}
          </button>
        </form>
      )}
    </AuthCard>
  );
};

export default ResetPassword;