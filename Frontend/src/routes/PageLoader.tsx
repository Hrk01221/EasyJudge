const PageLoader = () => (
  <div role="status" aria-label="Loading" className="flex min-h-screen items-center justify-center">
    <div className="h-6 w-6 animate-spin rounded-full border-2 border-gray-200 border-t-red-500" />
  </div>
);

export default PageLoader;