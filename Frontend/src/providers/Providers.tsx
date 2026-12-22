import { ProblemProvider } from "./ProblemProvider";

const Providers = ({ children }: { children: React.ReactNode }) => {
  return <ProblemProvider>{children}</ProblemProvider>;
};

export default Providers;
