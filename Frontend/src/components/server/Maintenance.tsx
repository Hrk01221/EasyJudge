const Maintenance = () => (
  <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
    <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 text-center">
      <p className="text-4xl">🛠️</p>
      <h1 className="mt-4 text-xl font-bold text-gray-900">Sorry, we can't reach the server</h1>
      <p className="mt-2 text-sm text-gray-500">
        EasyJudge might be under maintenance. Please try again in a little while.
      </p>
      <button
        type="button"
        onClick={() => window.location.reload()}
        className="mt-6 w-full cursor-pointer rounded-lg bg-red-500 py-2.5 text-sm font-semibold text-white hover:opacity-90"
      >
        Try again
      </button>
      <p className="mt-3 text-xs text-gray-400">
        We're still checking. You'll get in once it's back.
      </p>
    </div>
  </div>
);

export default Maintenance;