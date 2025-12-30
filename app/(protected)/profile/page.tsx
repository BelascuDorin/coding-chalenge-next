import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { UserProfile } from "@/components/profile/UserProfile";
import { LogoutButton } from "@/components/auth/LogoutButton";

export default async function ProfilePage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white shadow rounded-lg overflow-hidden">
          <div className="px-6 py-8">
            <div className="flex justify-between items-start mb-6">
              <h1 className="text-3xl font-bold text-gray-900">Profile</h1>
              <LogoutButton />
            </div>
            <UserProfile user={session.user} />
          </div>
        </div>
      </div>
    </div>
  );
}
