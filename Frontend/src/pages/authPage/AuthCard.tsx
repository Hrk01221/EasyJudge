import type { ReactNode } from "react";

const AuthCard = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className="flex min-h-screen items-center justify-center px-4 pt-16">
    <div className="w-full max-w-sm rounded-2xl border border-gray-200 bg-white p-6">
      <h1 className="mb-4 text-xl font-bold text-gray-900">{title}</h1>
      {children}
    </div>
  </div>
);

export default AuthCard;