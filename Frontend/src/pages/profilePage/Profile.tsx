import { useAuth } from "../../context/AuthContext";

const Profile = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen px-4 pt-24">
      <div className="mx-auto max-w-md rounded-2xl border border-gray-200 bg-white p-6">
        <h1 className="text-xl font-bold text-gray-900">{user?.username}</h1>
        <p className="mt-1 text-sm text-gray-500">{user?.email}</p>
      </div>
    </div>
  );
};

export default Profile;