import { useState, type FormEvent } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { changePassword } from "../../../api/auth";
import AuthCard from "../authPageComponents/AuthCard";
import {
  inputCls,
  buttonCls,
  passwordError,
  errorText,
} from "../authPageComponents/shared";

const empty = { current: "", next: "", confirm: "" };
const hidden = { current: false, next: false };

const fields = [
  { key: "current", label: "Current password", auto: "current-password" },
  { key: "next", label: "New password", auto: "new-password" },
  { key: "confirm", label: "Confirm new password", auto: "new-password" },
] as const;

const ChangePassword = () => {
  const [form, setForm] = useState(empty);
  const [visible, setVisible] = useState(hidden);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setMessage("");
    const invalid = passwordError(form.next, form.confirm);
    if (invalid) return setError(invalid);

    setError("");
    setLoading(true);
    try {
      const res = await changePassword(form.current, form.next);
      setMessage(res.message);
      setForm(empty);
      setVisible(hidden);
    } catch (err) {
      setError(errorText(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthCard
      title="Change password"
      desc="Enter your new password below to securely update your account password."
    >
      <form onSubmit={handleSubmit} className="space-y-3">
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
                required
                autoComplete={f.auto}
                value={form[f.key]}
                placeholder={f.label}
                aria-label={f.label}
                onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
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
        {error && <p className="text-xs text-red-600">{error}</p>}
        {message && <p className="text-xs text-green-600">{message}</p>}
        <button disabled={loading} className={`${buttonCls} mt-4`}>
          {loading ? "Saving…" : "Change password"}
        </button>
      </form>
    </AuthCard>
  );
};

export default ChangePassword;
