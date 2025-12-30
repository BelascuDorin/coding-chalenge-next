interface UserProfileProps {
  user: {
    name?: string | null;
    email?: string | null;
    image?: string | null;
  };
}

export function UserProfile({ user }: UserProfileProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-6">
        {user.image && (
          <img
            src={user.image}
            alt={user.name || "User profile"}
            className="w-24 h-24 rounded-full border-4 border-gray-200"
          />
        )}
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">
            {user.name || "User"}
          </h2>
          <p className="text-gray-600 mt-1">{user.email}</p>
        </div>
      </div>

      <div className="border-t border-gray-200 pt-6">
        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-sm font-medium text-gray-500">Full Name</dt>
            <dd className="mt-1 text-sm text-gray-900">
              {user.name || "Not provided"}
            </dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-gray-500">Email Address</dt>
            <dd className="mt-1 text-sm text-gray-900">
              {user.email || "Not provided"}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

