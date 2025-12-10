// pages/Profile.jsx - Main Component
import React, { useState, useEffect } from "react";
import {
  User,
  BookOpen,
  Code,
  Brain,
  MessageSquare,
  Settings,
} from "lucide-react";
import { useUserStore } from "../store/userStore";
import { useInterviewStore } from "../store/interviewStore";
import { useAIStore } from "../store/aiStore.js";
import { useResourceStore } from "../store/resourceStore";

// Import tab components
import PersonalInfoTab from "../components/Profile/PersonalInfoTab";
import SecurityTab from "../components/Profile/SecurityTab";
import ResourcesTab from "../components/Profile/ResourcesTab";
import QuizHistoryTab from "../components/Profile/QuizHistoryTab";
import InterviewHistoryTab from "../components/Profile/InterviewHistoryTab";
import StatsOverview from "../components/Profile/StatsOverview";
import QuizHistory from "../components/quiz/QuizHistory.jsx";
import InterviewHistory from "../components/interview/InterviewHistory.jsx";


const Profile = () => {
  const [activeTab, setActiveTab] = useState("personal");
  const { user, isLoading } = useUserStore();
  const { fetchInterviewHistory, interviewHistory } = useInterviewStore();
  const { fetchQuizHistory, quizHistory } = useAIStore();
  const { fetchUserResources, userResources } = useResourceStore();

  useEffect(() => {
    if (user) {
      // Fetch all user data
      fetchInterviewHistory({});
      fetchQuizHistory({});
      fetchUserResources();
    }
  }, [user]);

  const tabs = [
    {
      id: "personal",
      label: "Personal Info",
      icon: <User size={18} />,
      component: PersonalInfoTab,
    },
    {
      id: "security",
      label: "Security",
      icon: <Settings size={18} />,
      component: SecurityTab,
    },
    {
      id: "resources",
      label: "Resources",
      icon: <BookOpen size={18} />,
      component: ResourcesTab,
      count: userResources?.length || 0,
    },
    // {
    //   id: "quizzes",
    //   label: "Quiz History",
    //   icon: <Brain size={18} />,
    //   component: QuizHistory,
    //   count: quizHistory?.length || 0,
    // },
    // {
    //   id: "interviews",
    //   label: "Interviews",
    //   icon: <MessageSquare size={18} />,
    //   component: InterviewHistory,
    //   count: interviewHistory?.length || 0,
    // },
  ];

  if (isLoading || !user) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600"></div>
      </div>
    );
  }

  const ActiveComponent = tabs.find((tab) => tab.id === activeTab)?.component;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-6">
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-4">
              <div className="h-20 w-20 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                {user.firstName?.[0]?.toUpperCase() || "U"}
                {user.lastName?.[0]?.toUpperCase() || ""}
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  {user.firstName} {user.lastName}
                </h1>
                <p className="text-gray-600 mt-1">{user.email}</p>
                <div className="flex items-center space-x-2 mt-2">
                  <span
                    className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                      user.role === "admin"
                        ? "bg-purple-100 text-purple-800"
                        : "bg-blue-100 text-blue-800"
                    }`}
                  >
                    {user.role === "admin" ? "Admin" : "User"}
                  </span>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    Active
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Overview */}
        <StatsOverview user={user} />

        {/* Tabs Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          {/* Tab Navigation */}
          <div className="border-b border-gray-200 bg-gray-50">
            <nav className="flex space-x-1 px-6" aria-label="Tabs">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    flex items-center space-x-2 px-6 py-4 text-sm font-medium border-b-2 transition-all
                    ${
                      activeTab === tab.id
                        ? "border-blue-600 text-blue-600 bg-white"
                        : "border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300"
                    }
                  `}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                  {tab.count !== undefined && tab.count > 0 && (
                    <span className="ml-2 bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full text-xs font-semibold">
                      {tab.count}
                    </span>
                  )}
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {ActiveComponent && <ActiveComponent user={user} />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;