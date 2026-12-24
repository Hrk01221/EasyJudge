import AuthProvider from "./AuthProvider";
import { ProblemProvider } from "./ProblemProvider";

const Providers = ({ children }: { children: React.ReactNode }) => {
  return (
    <AuthProvider>
      <ProblemProvider>{children}</ProblemProvider>;
    </AuthProvider>
  );
};

export default Providers;
