import { useState, type FormEvent } from "react";
import { changePassword } from "../../api/auth";
import AuthCard from "./AuthCard";
import { inputCls, buttonCls, passwordError, errorText } from "./shared";

const empty = { current: "", next: "", confirm: "" };

const fields = [
  { key: "current", label: "Current password", auto: "current-password" },
  { key: "next", label: "New password", auto: "new-password" },
  { key: "confirm", label: "Confirm new password", auto: "new-password" },
] as const;

const ChangePassword = () => {
  const [form, setForm] = useState(empty);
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
    } catch (err) {
      setError(errorText(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthCard title="Change password">
      <form onSubmit={handleSubmit} className="space-y-3">
        {fields.map((f) => (
          <input key={f.key} type="password" required autoComplete={f.auto}
            value={form[f.key]} placeholder={f.label} aria-label={f.label}
            onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
            className={inputCls} />
        ))}
        {error && <p className="text-xs text-red-600">{error}</p>}
        {message && <p className="text-xs text-green-600">{message}</p>}
        <button disabled={loading} className={buttonCls}>
          {loading ? "Saving…" : "Change password"}
        </button>
      </form>
    </AuthCard>
  );
};

export default ChangePassword;