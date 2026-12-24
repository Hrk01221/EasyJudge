import { useEffect, useState, type FormEvent } from "react";
import { verifyOtp } from "../../../api/auth";

const OTP_LENGTH = 6;

interface Props {
  email: string;
  expiresAt: string;
  onClose: () => void;
  onVerified: () => void;
  onResend: () => Promise<void>;
}

const OtpModal = ({ email, expiresAt, onClose, onVerified, onResend }: Props) => {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const left = Math.max(0, Math.ceil((new Date(expiresAt).getTime() - now) / 1000));
  const time = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;

  const run = async (action: () => Promise<void>) => {
    setError(null);
    setBusy(true);
    try {
      await action();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setBusy(false);
    }
  };

  const handleVerify = (e: FormEvent) => {
    e.preventDefault();
    run(async () => {
      await verifyOtp(email, otp);
      onVerified();
    });
  };

  const handleResend = () =>
    run(async () => {
      await onResend();
      setOtp("");
      setNow(Date.now());
    });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <form
        role="dialog"
        aria-modal="true"
        aria-labelledby="otp-title"
        onSubmit={handleVerify}
        onKeyDown={(e) => e.key === "Escape" && onClose()}
        className="relative w-full max-w-sm rounded-2xl border border-gray-200 bg-white p-6 text-center"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-3 cursor-pointer text-xl text-gray-400 hover:text-gray-700"
        >
          ×
        </button>

        <h2 id="otp-title" className="text-xl font-bold text-gray-900">Verify your email</h2>
        <p className="mt-1 text-sm text-gray-500">
          Enter the code sent to <span className="font-medium text-gray-800">{email}</span>
        </p>

        <input
          autoFocus
          inputMode="numeric"
          autoComplete="one-time-code"
          aria-label="Verification code"
          value={otp}
          onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, OTP_LENGTH))}
          className="mt-5 w-full rounded-lg border border-gray-300 py-3 text-center font-mono text-2xl tracking-[0.5em] outline-none focus:border-gray-900"
        />

        <p className="mt-2 text-xs text-gray-500">
          {left > 0 ? `Code expires in ${time}` : "Code expired"}
        </p>
        {error && <p className="mt-2 text-xs text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={busy || left === 0 || otp.length !== OTP_LENGTH}
          className="mt-4 w-full cursor-pointer rounded-lg bg-red-500 py-2.5 text-sm font-semibold text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {busy ? "Please wait…" : "Verify"}
        </button>

        {left === 0 && (
          <button
            type="button"
            onClick={handleResend}
            disabled={busy}
            className="mt-3 cursor-pointer text-sm font-medium text-gray-700 hover:text-red-500"
          >
            Resend code
          </button>
        )}
      </form>
    </div>
  );
};

export default OtpModal;