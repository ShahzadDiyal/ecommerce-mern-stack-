// pages/Profile.tsx
import React, { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import Container from "../components/layout/Container";

const Profile: React.FC = () => {
  const auth = useContext(AuthContext);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: auth?.user?.name || '',
    email: auth?.user?.email || '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Update profile logic
    setIsEditing(false);
  };

  return (
    <Container>
      <div className="py-8 max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">My Profile</h1>

        <div className="bg-white rounded-lg shadow-sm border p-6">
          {isEditing ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="submit"
                  className="bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800"
                >
                  Save Changes
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="border border-gray-300 px-6 py-2 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="text-sm text-gray-500">Name</label>
                <p className="text-lg font-medium">{auth?.user?.name}</p>
              </div>

              <div>
                <label className="text-sm text-gray-500">Email</label>
                <p className="text-lg font-medium">{auth?.user?.email}</p>
              </div>

              <div>
                <label className="text-sm text-gray-500">Role</label>
                <p className="text-lg font-medium capitalize">{auth?.user?.role}</p>
              </div>

              <button
                onClick={() => setIsEditing(true)}
                className="mt-4 bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800"
              >
                Edit Profile
              </button>
            </div>
          )}
        </div>
      </div>
    </Container>
  );
};

export default Profile;