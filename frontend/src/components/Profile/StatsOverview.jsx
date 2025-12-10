// components/Profile/StatsOverview.jsx
import React from "react";
import {
  BookOpen,
  Brain,
  MessageSquare,
  Code,
  TrendingUp,
} from "lucide-react";
import { useResourceStore } from "../../store/resourceStore";
import { useAIStore } from "../../store/aiStore";
import { useInterviewStore } from "../../store/interviewStore";

const StatsOverview = ({ user }) => {
  const { userResources } = useResourceStore();
  const { quizHistory } = useAIStore();
  const { interviewHistory } = useInterviewStore();

  const stats = [
    {
      label: "Resources",
      value: userResources?.length || 0,
      icon: <BookOpen className="w-6 h-6" />,
      color: "bg-blue-500",
      bgColor: "bg-blue-50",
      textColor: "text-blue-600",
    },
    {
      label: "Quizzes Taken",
      value: quizHistory?.length || 0,
      icon: <Brain className="w-6 h-6" />,
      color: "bg-purple-500",
      bgColor: "bg-purple-50",
      textColor: "text-purple-600",
    },
    {
      label: "Interviews",
      value: interviewHistory?.length || 0,
      icon: <MessageSquare className="w-6 h-6" />,
      color: "bg-green-500",
      bgColor: "bg-green-50",
      textColor: "text-green-600",
    },
    {
      label: "DSA Problems",
      value: user.dsaProgress?.totalSolved || 0,
      icon: <Code className="w-6 h-6" />,
      color: "bg-orange-500",
      bgColor: "bg-orange-50",
      textColor: "text-orange-600",
    },
  ];

  const avgQuizScore =
    quizHistory?.length > 0
      ? Math.round(
          quizHistory.reduce((sum, quiz) => sum + (quiz.score || 0), 0) /
            quizHistory.length
        )
      : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow"
        >
          <div className="flex items-center justify-between mb-4">
            <div className={`p-3 rounded-lg ${stat.bgColor}`}>
              <div className={stat.textColor}>{stat.icon}</div>
            </div>
          </div>
          <div className="text-3xl font-bold text-gray-900 mb-1">
            {stat.value}
          </div>
          <div className="text-sm text-gray-600">{stat.label}</div>
        </div>
      ))}

      {/* Average Quiz Score Card */}
      <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl shadow-sm p-6 text-white hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between mb-4">
          <div className="p-3 rounded-lg bg-white/20 backdrop-blur-sm">
            <TrendingUp className="w-6 h-6" />
          </div>
        </div>
        <div className="text-3xl font-bold mb-1">{avgQuizScore}%</div>
        <div className="text-sm text-white/90">Avg Quiz Score</div>
      </div>
    </div>
  );
};

export default StatsOverview;