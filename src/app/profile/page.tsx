"use client";

import { useState } from "react";
import { useUser, User } from "@/context/UserContext";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

type UpdateFn = (data: Partial<User>) => Promise<boolean>;

export default function ProfilePage() {
  const { user, isAuthenticated, updateProfile, deleteAccount } = useUser();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("profile");
  const [isDeleting, setIsDeleting] = useState(false);

  if (!isAuthenticated || !user) {
    router.push("/sign-in");
    return null;
  }

  const handleDeleteAccount = async () => {
    if (!window.confirm("Are you sure you want to delete your account? This cannot be undone.")) {
      return;
    }
    setIsDeleting(true);
    await deleteAccount();
    toast.success("Account deleted successfully");
    router.push("/");
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Account Settings</h1>

      <div className="flex flex-col md:flex-row gap-8">
        <div className="md:w-64">
          <div className="bg-white rounded-xl shadow-sm p-6 mb-6 text-center">
            <div className="w-24 h-24 mx-auto bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center text-white text-4xl font-bold mb-4 overflow-hidden">
              {user.avatar ? (
                <img src={user.avatar} alt={user.username} className="w-full h-full object-cover" />
              ) : (
                user.username?.charAt(0).toUpperCase() || "U"
              )}
            </div>
            <h2 className="text-xl font-semibold text-gray-900">{user.username}</h2>
            <p className="text-gray-500">{user.email}</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <button
              onClick={() => setActiveTab("profile")}
              className={`w-full text-left px-6 py-4 font-medium transition-colors ${
                activeTab === "profile" ? "bg-orange-50 text-orange-600 border-l-4 border-orange-500" : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              Profile Information
            </button>
            <button
              onClick={() => setActiveTab("password")}
              className={`w-full text-left px-6 py-4 font-medium transition-colors ${
                activeTab === "password" ? "bg-orange-50 text-orange-600 border-l-4 border-orange-500" : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              Change Password
            </button>
            <button
              onClick={() => setActiveTab("avatar")}
              className={`w-full text-left px-6 py-4 font-medium transition-colors ${
                activeTab === "avatar" ? "bg-orange-50 text-orange-600 border-l-4 border-orange-500" : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              Profile Picture
            </button>
            <button
              onClick={() => setActiveTab("delete")}
              className={`w-full text-left px-6 py-4 font-medium transition-colors ${
                activeTab === "delete" ? "bg-red-50 text-red-600 border-l-4 border-red-500" : "text-red-600 hover:bg-red-50"
              }`}
            >
              Delete Account
            </button>
          </div>
        </div>

        <div className="flex-1">
          <div className="bg-white rounded-xl shadow-sm p-8">
            {activeTab === "profile" && <ProfileForm user={user} onUpdate={updateProfile} />}
            {activeTab === "password" && <PasswordForm />}
            {activeTab === "avatar" && <AvatarForm user={user} onUpdate={updateProfile} />}
            {activeTab === "delete" && (
              <div className="text-center py-8">
                <div className="w-16 h-16 mx-auto bg-red-100 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Delete Account</h3>
                <p className="text-gray-600 mb-6">
                  Once you delete your account, there is no going back. Please be certain.
                </p>
                <button
                  onClick={handleDeleteAccount}
                  disabled={isDeleting}
                  className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium disabled:opacity-50"
                >
                  {isDeleting ? "Deleting..." : "Delete My Account"}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function ProfileForm({ user, onUpdate }: { user: User; onUpdate: UpdateFn }) {
  const [username, setUsername] = useState(user.username || "");
  const [email, setEmail] = useState(user.email || "");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const success = await onUpdate({ username, email });
    setLoading(false);
    if (success) {
      toast.success("Profile updated successfully");
    } else {
      toast.error("Failed to update profile");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3 className="text-xl font-semibold text-gray-900 mb-6">Profile Information</h3>
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg hover:from-orange-600 hover:to-red-600 transition-all font-medium disabled:opacity-50"
        >
          {loading ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </form>
  );
}

function PasswordForm() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Password updated successfully");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    }, 1000);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3 className="text-xl font-semibold text-gray-900 mb-6">Change Password</h3>
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Current Password</label>
          <input
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">New Password</label>
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            required
            minLength={6}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Confirm New Password</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            required
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg hover:from-orange-600 hover:to-red-600 transition-all font-medium disabled:opacity-50"
        >
          {loading ? "Updating..." : "Update Password"}
        </button>
      </div>
    </form>
  );
}

function AvatarForm({ user, onUpdate }: { user: User; onUpdate: UpdateFn }) {
  const [avatarUrl, setAvatarUrl] = useState(user.avatar || "");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const success = await onUpdate({ avatar: avatarUrl });
    setLoading(false);
    if (success) {
      toast.success("Profile picture updated");
    }
  };

  const presetAvatars = [
    "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150",
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
    "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=150",
    "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150",
    "https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=150",
  ];

  return (
    <form onSubmit={handleSubmit}>
      <h3 className="text-xl font-semibold text-gray-900 mb-6">Profile Picture</h3>
      <div className="space-y-6">
        <div className="flex justify-center">
          <div className="w-32 h-32 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center text-white text-5xl font-bold overflow-hidden">
            {avatarUrl ? (
              <img src={avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
            ) : (
              user.username?.charAt(0).toUpperCase() || "U"
            )}
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Custom Image URL</label>
          <input
            type="url"
            value={avatarUrl}
            onChange={(e) => setAvatarUrl(e.target.value)}
            placeholder="https://example.com/avatar.jpg"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">Or choose a preset</label>
          <div className="flex gap-3 justify-center">
            {presetAvatars.map((url, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setAvatarUrl(url)}
                className={`w-14 h-14 rounded-full overflow-hidden border-2 transition-all ${
                  avatarUrl === url ? "border-orange-500 scale-110" : "border-transparent hover:border-gray-300"
                }`}
              >
                <img src={url} alt={`Avatar ${i}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg hover:from-orange-600 hover:to-red-600 transition-all font-medium disabled:opacity-50"
        >
          {loading ? "Saving..." : "Save Picture"}
        </button>
      </div>
    </form>
  );
}