import type { ReactNode } from "react";

const AuthCard = ({ title, desc="" , children}: { title: string; desc : string; children: ReactNode }) => (
  <div className="flex min-h-screen items-center justify-center px-4 pt-16 animate-fade-in">
    <div className="w-full max-w-sm rounded-2xl border border-gray-300 bg-gray-50 p-6 shadow-lg hover:border-gray-400">
      <h1 className="mb-4 text-xl font-bold text-gray-900">{title}</h1>
      <p className="text-[12px] text-gray-500 mb-4">{desc}</p>
      {children}
    </div>
  </div>
);

export default AuthCard;