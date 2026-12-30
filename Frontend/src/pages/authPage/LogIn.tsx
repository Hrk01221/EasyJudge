import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import Editor from "@monaco-editor/react";
import { FcGoogle } from "react-icons/fc";
import { FaGithub, FaEye, FaEyeSlash } from "react-icons/fa";
import { login } from "../../api/auth";
import { useAuth } from "../../context/AuthContext";
import { Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000/api/v1";

const WELCOME_CODE = `
// Welcome to EasyJudge!
// Solve. Submit. Get judged in seconds.
int main() {
    cout << "Welcome back to EasyJudge, " << user << "!\\n";
    cout << "Ready to collect some ACs today?\\n";
    return 0;
}
`;

type LoginFormValues = {
  email: string;
  password: string;
};

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { refreshUser } = useAuth();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    defaultValues: { email: "", password: "" },
  });

  // OAuth: backend handles the provider redirect + callback
  const oauthLogin = (provider: "google" | "github") => {
    window.location.href = `${API_URL}/auth/${provider}/login`;
  };

  const onSubmit = async ({ email, password }: LoginFormValues) => {
    try {
      await login(email, password); // cookies are set by the backend
      await refreshUser(); // loads the user into the auth context
      navigate(location.state?.from ?? "/profile", { replace: true });
    } catch (err) {
      setError("root", {
        message: err instanceof Error ? err.message : "Something went wrong",
      });
    }
  };

  return (
    <div className="lg:pt-16 h-screen box-border flex justify-center items-center lg:bg-linear-to-br from-logoright/10 via-logoright/5 to-logoright/2">
      <div className="w-[95%] lg:w-[80%] h-[80%] lg:h-[calc(100%-4rem)] grid lg:grid-cols-2 shadow-[0_25px_70px_-20px_rgba(0,0,0,0.45)] ring-1 ring-black/5 rounded-2xl overflow-hidden animate-fade-in animation-delay-100">
        {/* left */}
        <div className="hidden p-6 lg:flex flex-col gap-4 bg-[#0f1117] text-gray-200">
          <div className="text-center">
            <h2 className="text-2xl font-bold flex gap-2 mb-2 justify-center items-center">
              Welcome back to
              <span className="text-lg lg:text-xl font-tektur font-bold tracking-wide bg-white px-4 py-1 rounded-lg">
                <span className="text-logoleft">Easy</span>
                <span className="text-logoright">Judge</span>
              </span>
            </h2>
            <p className="text-sm text-gray-400 mt-1">
              Write. Submit. Get your verdict in seconds.
            </p>
          </div>

          {/* editor window */}
          <div className="flex-1 min-h-0 flex flex-col rounded-xl overflow-hidden border border-white/10 bg-[#1e1e1e]">
            {/* title bar */}
            <div className="flex items-center justify-between px-3 py-2 bg-[#252526] border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500" />
                <span className="w-3 h-3 rounded-full bg-yellow-500" />
                <span className="w-3 h-3 rounded-full bg-green-500" />
                <span className="ml-3 text-xs text-gray-300 bg-[#1e1e1e] px-3 py-1 rounded-t">
                  welcome.cpp
                </span>
              </div>
              <span className="text-xs text-gray-400">C++17 · GNU G++</span>
            </div>

            {/* code */}
            <div className="flex-1 min-h-0">
              <Editor
                height="100%"
                language="cpp"
                theme="vs-dark"
                value={WELCOME_CODE}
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

            {/* console / verdict */}
            <div className="border-t border-white/10 bg-[#181818] px-4 py-3 font-mono text-xs space-y-1">
              <div className="text-gray-500">$ ./welcome &lt; input.txt</div>
              <div className="text-gray-300">Welcome back to EasyJudge</div>
              <div className="text-gray-300">
                Ready to collect some ACs today?
              </div>
              <div className="flex items-center gap-3 pt-2">
                <span className="px-2 py-0.5 rounded bg-green-500/15 text-green-400 font-semibold">
                  ✓ Accepted
                </span>
                <span className="text-gray-400">Time: 15 ms</span>
                <span className="text-gray-400">Memory: 3.2 MB</span>
              </div>
            </div>
          </div>

          {/* small stats strip */}
          <div className="grid grid-cols-3 gap-3 text-center">
            {[
              { label: "Languages", value: "C++ · Py · Java" },
              { label: "Verdicts", value: "AC · WA · TLE" },
              { label: "Judging", value: "Instant" },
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

        {/* right */}
        <div className="bg-linear-to-br from-white to-logoright/10 flex flex-col items-center justify-center p-8 overflow-y-auto">

          <div className="flex flex-col gap-2 justify-center items-center">
            <h1 className="text-2xl font-sans font-bold">Sign in</h1>
            <span className="text-[12px] text-gray-500 italic">
              Welcome back! Your next coding challenge awaits.
            </span>
          </div>

          <div className="w-full max-w-sm mt-8  lg:mt-16">
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="space-y-4"
            >
              <div>
                <div className="flex items-center gap-1">
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Email or username
                  </label>
                  <span className="text-red-500">*</span>
                </div>
                <input
                  id="email"
                  type="text"
                  autoComplete="username"
                  aria-invalid={!!errors.email}
                  {...register("email", {
                    setValueAs: (v: string) => v.trim(),
                    required: "Email or username is required",
                  })}
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-logoright focus:ring-2 focus:ring-logoright/20"
                />
                {errors.email && (
                  <p role="alert" className="mt-1 text-[12px] text-red-600">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-1">
                    <label
                      htmlFor="password"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Password
                    </label>
                    <span className="text-red-500">*</span>
                  </div>
                  <Link
                    to="/forgot-password"
                    className="text-xs text-red-500 hover:underline"
                  >
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    aria-invalid={!!errors.password}
                    {...register("password", {
                      required: "Password is required",
                    })}
                    placeholder="••••••••••••••"
                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 pr-10 text-sm outline-none focus:border-logoright focus:ring-2 focus:ring-logoright/20"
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
                {errors.password && (
                  <p role="alert" className="mt-1 text-[12px] text-red-600">
                    {errors.password.message}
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
                className="w-full rounded-lg bg-red-500 cursor-pointer py-2.5 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed transition flex items-center justify-center gap-2"
              >
                {isSubmitting && <Loader2 size={18} className="animate-spin" />}

                {isSubmitting ? "Signing in..." : "Sign in"}
              </button>
            </form>

            {/* divider */}
            <div className="flex items-center gap-3 my-6">
              <div className="h-px flex-1 bg-gray-200" />
              <span className="text-xs text-gray-400 tracking-wide">
                or sign-in using
              </span>
              <div className="h-px flex-1 bg-gray-200" />
            </div>

            {/* OAuth buttons */}
            <div className="mt-6 grid grid-cols-2 gap-3">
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

            <div className="text-sm text-gray-500 mt-8 gap-2 flex justify-center items-center">
              Don't have an account?
              <Link
                to="/sign-up"
                className="font-medium text-logoright hover:underline"
              >
                Create one
              </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Login;