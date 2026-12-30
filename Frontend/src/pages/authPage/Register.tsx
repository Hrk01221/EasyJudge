import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import Editor from "@monaco-editor/react";
import { FcGoogle } from "react-icons/fc";
import { FaGithub, FaEye, FaEyeSlash } from "react-icons/fa";
import { register as registerUser } from "../../api/auth";
import { Check, Loader2 } from "lucide-react";
import OtpModal from "./authPageComponents/OtpModel";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000/api/v1";

const SIGNUP_CODE = `// Day 1 at EasyJudge
// Every legend starts with 0 solved.
int main() {
    int solved = 0, streak = 0;
    cout << "Account created: " << handle << "\\n";
    cout << "Solved: " << solved << " | Streak: " << streak << "\\n";
    cout << "Your first AC is one submit away.\\n";
    return 0;
}
`;

const USERNAME_RE = /^[a-zA-Z0-9_]{3,20}$/;

const PASSWORD_RULES = [
  { label: "At least 8 characters", test: (pw: string) => pw.length >= 8 },
  { label: "1 uppercase letter", test: (pw: string) => /[A-Z]/.test(pw) },
  {
    label: "1 special character",
    test: (pw: string) => /[^a-zA-Z0-9]/.test(pw),
  },
];

const inputCls =
  "w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-logoright focus:ring-2 focus:ring-logoright/20";

type RegisterFormValues = {
  username: string;
  email: string;
  password: string;
  confirm: string;
};

const Register = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [pending, setPending] = useState<{
    email: string;
    expiresAt: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    control,
    getValues,
    trigger,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    mode: "onTouched", // validate on blur, then on every change
    defaultValues: { username: "", email: "", password: "", confirm: "" },
  });

  // re-render live for the console preview and the password checklist
  const username = useWatch({ control, name: "username" });
  const password = useWatch({ control, name: "password" });

  // OAuth sign-up is the same flow as OAuth login: backend creates the user on first callback
  const oauthLogin = (provider: "google" | "github") => {
    window.location.href = `${API_URL}/auth/${provider}/login`;
  };

  // used by both the first submit and "resend" in the popup
  const sendOtp = async ({ username, email, password }: RegisterFormValues) => {
    const res = await registerUser({ username, email, password });
    setPending({ email: res.email, expiresAt: res.expires_at }); // opens the popup
  };

  const onSubmit = async (values: RegisterFormValues) => {
    try {
      await sendOtp(values);
    } catch (err) {
      setError("root", {
        message: err instanceof Error ? err.message : "Something went wrong",
      });
    }
  };

  return (
    <div className="pt-20 lg:pb-4 min-h-screen box-border flex justify-center items-center lg:bg-linear-to-br from-logoright/10 via-logoright/5 to-logoright/2">
      <div className="w-[95%] lg:w-[85%] xl:w-[80%] lg:min-h-[calc(100vh-6rem)] grid lg:grid-cols-2 shadow-[0_25px_70px_-20px_rgba(0,0,0,0.45)] ring-1 ring-black/5 rounded-2xl overflow-hidden animate-fade-in animation-delay-100">
        {/* left (dark showcase) — mirrored from the sign-in page */}
        <div className="hidden p-6 lg:flex flex-col gap-4 bg-[#0f1117] text-gray-200">
          <div className="text-center">
            <h2 className="text-2xl font-bold flex gap-2 mb-2 justify-center items-center">
              Welcome to
              <span className="text-lg lg:text-xl font-tektur font-bold tracking-wide bg-white px-4 py-1 rounded-lg">
                <span className="text-logoleft">Easy</span>
                <span className="text-logoright">Judge</span>
              </span>
            </h2>
            <p className="text-sm text-gray-400 mt-1">
              Solve problems. Track your progress. Climb the ranks.
            </p>
          </div>

          {/* editor window */}
          <div className="flex-1 min-h-0 flex flex-col rounded-xl overflow-hidden border border-white/10 bg-[#1e1e1e]">
            <div className="flex items-center justify-between px-3 py-2 bg-[#252526] border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500" />
                <span className="w-3 h-3 rounded-full bg-yellow-500" />
                <span className="w-3 h-3 rounded-full bg-green-500" />
                <span className="ml-3 text-xs text-gray-300 bg-[#1e1e1e] px-3 py-1 rounded-t">
                  day_one.cpp
                </span>
              </div>
              <span className="text-xs text-gray-400">C++17 · GNU G++</span>
            </div>

            <div className="flex-1 min-h-0">
              <Editor
                height="70%"
                language="cpp"
                theme="vs-dark"
                value={SIGNUP_CODE}
                loading={
                  <div className="text-gray-400 text-sm p-4">
                    Loading editor…
                  </div>
                }
                options={{
                  readOnly: true,
                  domReadOnly: true,
                  minimap: { enabled: false },
                  fontSize: 14,
                  scrollBeyondLastLine: false,
                  renderLineHighlight: "none",
                  contextmenu: false,
                  overviewRulerLanes: 0,
                  folding: false,
                  padding: { top: 12 },
                  scrollbar: { vertical: "hidden", horizontal: "hidden" },
                }}
              />
            </div>

            {/* console — echoes the username as you type */}
            <div className="border-t border-white/10 bg-[#181818] px-4 py-3 font-mono text-xs space-y-1">
              <div className="text-gray-500">
                $ echo "{username || "new_coder"}" | ./day_one
              </div>
              <div className="text-gray-300">
                Account created: {username || "new_coder"}
              </div>
              <div className="text-gray-300">Solved: 0 | Streak: 0</div>
              <div className="text-gray-300">
                Your first AC is one submit away.
              </div>
              <div className="flex items-center gap-3 pt-2">
                <span className="px-2 py-0.5 rounded bg-green-500/15 text-green-400 font-semibold">
                  ✓ Accepted
                </span>
                <span className="text-gray-400">Time: 0 ms</span>
                <span className="text-gray-400">Memory: 1.0 MB</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center">
            {[
              { label: "Practice problems", value: "Solve" },
              { label: "Contests & ratings", value: "Compete" },
              { label: "Leaderboard", value: "Climb" },
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-lg bg-white/5 border border-white/10 py-2"
              >
                <div className="text-sm font-semibold text-gray-100">
                  {s.value}
                </div>
                <div className="text-[11px] text-gray-400">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* right (form) */}
        <div className="bg-linear-to-bl from-white to-logoright/10 flex flex-col items-center justify-center gap-5 p-8">
          <div className="flex flex-col gap-2 justify-center items-center">
            <h1 className="text-2xl font-sans font-bold">Create account</h1>
            <span className="text-[12px] text-gray-500 italic text-center">
              Start your journey. Code, learn, and grow with EasyJudge.
            </span>
          </div>

          <div className="w-full max-w-sm">
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-3.5"
              noValidate
            >
              {/* username */}
              <div>
                <div className="flex items-center gap-1">
                  <label
                    htmlFor="username"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Username
                  </label>
                  <span className="text-red-500">*</span>
                </div>
                <input
                  id="username"
                  type="text"
                  autoComplete="username"
                  aria-invalid={!!errors.username}
                  {...register("username", {
                    setValueAs: (v: string) => v.trim(),
                    required: "Username is required",
                    pattern: {
                      value: USERNAME_RE,
                      message: "Username must be 3–20 letters, digits or _",
                    },
                  })}
                  placeholder="Your Name"
                  className={`${inputCls} ${errors.username ? "border-red-400" : ""}`}
                />
                {errors.username && (
                  <p role="alert" className="text-[11px] mt-1 text-red-500">
                    {errors.username.message}
                  </p>
                )}
              </div>

              {/* email */}
              <div>
                <div className="flex items-center gap-1">
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Email
                  </label>
                  <span className="text-red-500">*</span>
                </div>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  aria-invalid={!!errors.email}
                  {...register("email", {
                    setValueAs: (v: string) => v.trim(),
                    required: "Email is required",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Enter a valid email address",
                    },
                  })}
                  placeholder="you@example.com"
                  className={`${inputCls} ${errors.email ? "border-red-400" : ""}`}
                />
                {errors.email && (
                  <p role="alert" className="text-[11px] mt-1 text-red-500">
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* password + requirements */}
              <div>
                <div className="flex items-center gap-1">
                  <label
                    htmlFor="password"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Password
                  </label>
                  <span className="text-red-500">*</span>
                </div>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    aria-invalid={!!errors.password}
                    {...register("password", {
                      required: "Password is required",
                      validate: (pw) => {
                        const missing = PASSWORD_RULES.filter((r) => !r.test(pw));
                        return (
                          missing.length === 0 ||
                          `Password needs: ${missing.map((r) => r.label.toLowerCase()).join(", ")}`
                        );
                      },
                      // re-check "confirm" if the password changes afterwards
                      onChange: () => {
                        if (getValues("confirm")) trigger("confirm");
                      },
                    })}
                    placeholder="Create a password"
                    className={`${inputCls} pr-10 ${errors.password ? "border-red-400" : ""}`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="cursor-pointer absolute inset-y-0 right-0 px-3 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
                <ul className="mt-2 space-y-1">
                  {PASSWORD_RULES.map((rule) => {
                    const met = rule.test(password);
                    return (
                      <li
                        key={rule.label}
                        className={`flex items-center gap-2 text-[12px] transition-colors ${
                          met ? "text-gray-800" : "text-gray-400"
                        }`}
                      >
                        <span className="flex w-3 justify-center">
                          {met ? (
                            <Check size={12} className="text-green-600" />
                          ) : (
                            <span className="h-1.5 w-1.5 rounded-full bg-gray-300" />
                          )}
                        </span>
                        {rule.label}
                        <span className="sr-only">
                          {met ? "(met)" : "(missing)"}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* confirm */}
              <div>
                <div className="flex items-center gap-1">
                  <label
                    htmlFor="confirm"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Confirm password
                  </label>
                  <span className="text-red-500">*</span>
                </div>
                <input
                  id="confirm"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  aria-invalid={!!errors.confirm}
                  {...register("confirm", {
                    required: "Confirm your password",
                    validate: (v, values) =>
                      v === values.password || "Passwords don't match",
                  })}
                  placeholder="Repeat your password"
                  className={`${inputCls} ${errors.confirm ? "border-red-400" : ""}`}
                />
                {errors.confirm && (
                  <p role="alert" className="text-[11px] mt-1 text-red-500">
                    {errors.confirm.message}
                  </p>
                )}
              </div>

              <p
                role="alert"
                className="min-h-4.5 text-right text-[12px] text-red-600"
              >
                {errors.root && `*${errors.root.message}`}
              </p>

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-5 w-full rounded-lg bg-red-500 cursor-pointer py-2.5 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed transition flex items-center justify-center gap-2"
              >
                {isSubmitting && <Loader2 size={18} className="animate-spin" />}
                {isSubmitting ? "Creating account…" : "Create account"}
              </button>
            </form>

            {/* divider */}
            <div className="flex items-center gap-3 my-5">
              <div className="h-px flex-1 bg-gray-200" />
              <span className="text-xs text-gray-400 tracking-wide">
                or sign-up using
              </span>
              <div className="h-px flex-1 bg-gray-200" />
            </div>

            {/* OAuth buttons */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => oauthLogin("google")}
                className="cursor-pointer flex items-center justify-center gap-2 rounded-lg border border-gray-300 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition"
              >
                <FcGoogle className="text-xl" />
                Google
              </button>
              <button
                type="button"
                onClick={() => oauthLogin("github")}
                className="cursor-pointer flex items-center justify-center gap-2 rounded-lg bg-[#24292f] py-2.5 text-sm font-medium text-white hover:bg-[#1b1f23] transition"
              >
                <FaGithub className="text-xl" />
                GitHub
              </button>
            </div>

            <div className="text-sm text-gray-500 mt-6 gap-2 flex justify-center items-center">
              Already have an account?
              <Link
                to="/sign-in"
                className="font-medium text-logoright hover:underline"
              >
                Sign in
              </Link>
            </div>
          </div>
        </div>
      </div>
      {pending && (
        <OtpModal
          email={pending.email}
          expiresAt={pending.expiresAt}
          onClose={() => setPending(null)}
          onVerified={() => navigate("/sign-in")}
          onResend={() => sendOtp(getValues())}
        />
      )}
    </div>
  );
};

export default Register;