export const inputCls =
  "w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-gray-900";

export const buttonCls =
  "w-full cursor-pointer rounded-lg bg-red-500 py-2.5 text-sm font-semibold text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60";

export const passwordError = (pw: string, confirm: string) => {
  if (pw.length < 8) return "Password must be at least 8 characters";
  if (!/[A-Z]/.test(pw) || !/[^a-zA-Z0-9]/.test(pw))
    return "Add 1 uppercase letter and 1 special character";
  if (pw !== confirm) return "Passwords don't match";
  return null;
};

export const errorText = (err: unknown) =>
  err instanceof Error ? err.message : "Something went wrong";