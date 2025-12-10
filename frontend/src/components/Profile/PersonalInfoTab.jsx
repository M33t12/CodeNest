// components/Profile/PersonalInfoTab.jsx
import React, { useState, useEffect } from "react";
import {
  Edit,
  Save,
  X,
  Linkedin,
  Github,
  Globe,
  ExternalLink,
  Mail,
  User,
} from "lucide-react";
import { useUserStore } from "../../store/userStore";
import { toast } from "react-hot-toast";

const PersonalInfoTab = ({ user }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    firstName: "",
    lastName: "",
    profile: {
      linkedin: "",
      github: "",
      website: "",
      bio: "",
    },
  });
  const { updateUserProfile, isLoading } = useUserStore();

  useEffect(() => {
    if (user) {
      setEditData({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        profile: {
          linkedin: user.profile?.linkedin || "",
          github: user.profile?.github || "",
          website: user.profile?.website || "",
          bio: user.profile?.bio || "",
        },
      });
    }
  }, [user]);

  const handleSave = async () => {
    try {
      await updateUserProfile(editData);
      setIsEditing(false);
      toast.success("Profile updated successfully!");
    } catch (error) {
      toast.error("Failed to update profile");
      console.error("Failed to update profile:", error);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    if (user) {
      setEditData({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        profile: {
          linkedin: user.profile?.linkedin || "",
          github: user.profile?.github || "",
          website: user.profile?.website || "",
          bio: user.profile?.bio || "",
        },
      });
    }
  };

  const formatUrl = (url) => {
    if (!url) return "";
    if (!url.startsWith("http://") && !url.startsWith("https://")) {
      return `https://${url}`;
    }
    return url;
  };

  const renderProfileLink = (url, icon, label) => {
    if (!url) {
      return (
        <div className="text-gray-400 italic flex items-center space-x-2">
          {icon}
          <span>Not set</span>
        </div>
      );
    }

    const formattedUrl = formatUrl(url);

    return (
      <a
        href={formattedUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 hover:underline transition-colors group"
      >
        {icon}
        <span className="break-all">{url}</span>
        <ExternalLink
          size={14}
          className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
        />
      </a>
    );
  };

  return (
    <div className="max-w-4xl">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Personal Information</h2>
          <p className="text-gray-600 mt-1">
            Manage your personal details and social links
          </p>
        </div>
        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
          >
            <Edit size={18} />
            <span>Edit Profile</span>
          </button>
        ) : (
          <div className="flex space-x-3">
            <button
              onClick={handleSave}
              disabled={isLoading}
              className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors shadow-sm disabled:opacity-50"
            >
              <Save size={18} />
              <span>{isLoading ? "Saving..." : "Save"}</span>
            </button>
            <button
              onClick={handleCancel}
              disabled={isLoading}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
            >
              <X size={18} />
              <span>Cancel</span>
            </button>
          </div>
        )}
      </div>

      {/* Form */}
      <div className="space-y-6 text-gray-900">
        {/* Basic Information */}
        <div className="bg-gray-50 rounded-xl p-6 space-y-6">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center space-x-2">
            <User size={20} />
            <span>Basic Information</span>
          </h3>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                First Name
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={editData.firstName}
                  onChange={(e) =>
                    setEditData({ ...editData, firstName: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  placeholder="Enter first name"
                />
              ) : (
                <div className="px-4 py-3 bg-white border border-gray-200 rounded-lg text-gray-900">
                  {user.firstName || "Not set"}
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Last Name
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={editData.lastName}
                  onChange={(e) =>
                    setEditData({ ...editData, lastName: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  placeholder="Enter last name"
                />
              ) : (
                <div className="px-4 py-3 bg-white border border-gray-200 rounded-lg text-gray-900">
                  {user.lastName || "Not set"}
                </div>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center space-x-2">
              <Mail size={16} />
              <span>Email Address</span>
            </label>
            <div className="px-4 py-3 bg-gray-100 border border-gray-200 rounded-lg text-gray-600">
              {user.email}
              <span className="ml-2 text-xs text-gray-500">(Cannot be changed)</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Bio
            </label>
            {isEditing ? (
              <textarea
                rows={4}
                value={editData.profile.bio}
                onChange={(e) =>
                  setEditData({
                    ...editData,
                    profile: { ...editData.profile, bio: e.target.value },
                  })
                }
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                placeholder="Tell us about yourself..."
              />
            ) : (
              <div className="px-4 py-3 bg-white border border-gray-200 rounded-lg text-gray-900 min-h-[100px]">
                {user.profile?.bio || (
                  <span className="text-gray-400 italic">No bio added</span>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Social Links */}
        <div className="bg-gray-50 rounded-xl p-6 space-y-6 text-gray-900">
          <h3 className="text-lg font-semibold text-gray-900">Social Links</h3>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center space-x-2">
                <Linkedin size={16} className="text-blue-600" />
                <span>LinkedIn Profile</span>
              </label>
              {isEditing ? (
                <input
                  type="url"
                  value={editData.profile.linkedin}
                  onChange={(e) =>
                    setEditData({
                      ...editData,
                      profile: { ...editData.profile, linkedin: e.target.value },
                    })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  placeholder="linkedin.com/in/username or full URL"
                />
              ) : (
                <div className="px-4 py-3 bg-white border border-gray-200 rounded-lg">
                  {renderProfileLink(
                    user.profile?.linkedin,
                    <Linkedin size={16} className="text-blue-600" />,
                    "LinkedIn"
                  )}
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center space-x-2">
                <Github size={16} />
                <span>GitHub Profile</span>
              </label>
              {isEditing ? (
                <input
                  type="url"
                  value={editData.profile.github}
                  onChange={(e) =>
                    setEditData({
                      ...editData,
                      profile: { ...editData.profile, github: e.target.value },
                    })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  placeholder="github.com/username or full URL"
                />
              ) : (
                <div className="px-4 py-3 bg-white border border-gray-200 rounded-lg">
                  {renderProfileLink(
                    user.profile?.github,
                    <Github size={16} />,
                    "GitHub"
                  )}
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center space-x-2">
                <Globe size={16} className="text-green-600" />
                <span>Personal Website</span>
              </label>
              {isEditing ? (
                <input
                  type="url"
                  value={editData.profile.website}
                  onChange={(e) =>
                    setEditData({
                      ...editData,
                      profile: { ...editData.profile, website: e.target.value },
                    })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  placeholder="yourwebsite.com or full URL"
                />
              ) : (
                <div className="px-4 py-3 bg-white border border-gray-200 rounded-lg">
                  {renderProfileLink(
                    user.profile?.website,
                    <Globe size={16} className="text-green-600" />,
                    "Website"
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PersonalInfoTab;