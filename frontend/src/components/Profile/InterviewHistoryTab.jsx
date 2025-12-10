// components/Profile/InterviewHistoryTab.jsx
import React, { useState } from "react";
import {
  MessageSquare,
  Clock,
  Calendar,
  CheckCircle,
  XCircle,
  PlayCircle,
  Award,
  TrendingUp,
  Target,
  Zap,
} from "lucide-react";
import { useInterviewStore } from "../../store/interviewStore";
import { useNavigate } from "react-router-dom";

const InterviewHistoryTab = () => {
  const { interviewHistory, isLoading } = useInterviewStore();
  const [expandedInterview, setExpandedInterview] = useState(null);
  const navigate = useNavigate();

  const getStatusBadge = (status) => {
    const statusMap = {
      completed: {
        bg: "bg-green-100",
        text: "text-green-800",
        icon: <CheckCircle size={14} />,
        label: "Completed",
      },
      "in-progress": {
        bg: "bg-blue-100",
        text: "text-blue-800",
        icon: <PlayCircle size={14} />,
        label: "In Progress",
      },
      cancelled: {
        bg: "bg-red-100",
        text: "text-red-800",
        icon: <XCircle size={14} />,
        label: "Cancelled",
      },
      initialized: {
        bg: "bg-yellow-100",
        text: "text-yellow-800",
        icon: <Clock size={14} />,
        label: "Initialized",
      },
    };
    return statusMap[status] || statusMap.initialized;
  };

  const getTypeColor = (type) => {
    return type === "technical"
      ? "bg-purple-100 text-purple-800"
      : "bg-blue-100 text-blue-800";
  };

  const formatDuration = (seconds) => {
    if (!seconds) return "N/A";
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}m ${secs}s`;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const completedInterviews = interviewHistory?.filter(
    (i) => i.status === "completed"
  );
  const stats = {
    total: interviewHistory?.length || 0,
    completed: completedInterviews?.length || 0,
    avgScore:
      completedInterviews?.length > 0
        ? Math.round(
            completedInterviews.reduce(
              (sum, interview) =>
                sum + (interview.performanceMetrics?.overallScore || 0),
              0
            ) / completedInterviews.length
          )
        : 0,
    technical:
      interviewHistory?.filter((i) => i.interviewType === "technical").length ||
      0,
    nonTechnical:
      interviewHistory?.filter((i) => i.interviewType === "non-technical")
        .length || 0,
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Interview History</h2>
        <p className="text-gray-600 mt-1">
          Review your past interview performances and feedback
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-5 border border-blue-200">
          <div className="flex items-center justify-between mb-2">
            <MessageSquare size={24} className="text-blue-600" />
          </div>
          <div className="text-2xl font-bold text-blue-900">{stats.total}</div>
          <div className="text-sm text-blue-700">Total Interviews</div>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-5 border border-green-200">
          <div className="flex items-center justify-between mb-2">
            <CheckCircle size={24} className="text-green-600" />
          </div>
          <div className="text-2xl font-bold text-green-900">
            {stats.completed}
          </div>
          <div className="text-sm text-green-700">Completed</div>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-5 border border-purple-200">
          <div className="flex items-center justify-between mb-2">
            <Award size={24} className="text-purple-600" />
          </div>
          <div className="text-2xl font-bold text-purple-900">
            {stats.avgScore}%
          </div>
          <div className="text-sm text-purple-700">Avg Score</div>
        </div>

        <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-xl p-5 border border-indigo-200">
          <div className="flex items-center justify-between mb-2">
            <Zap size={24} className="text-indigo-600" />
          </div>
          <div className="text-2xl font-bold text-indigo-900">
            {stats.technical}
          </div>
          <div className="text-sm text-indigo-700">Technical</div>
        </div>

        <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 rounded-xl p-5 border border-cyan-200">
          <div className="flex items-center justify-between mb-2">
            <Target size={24} className="text-cyan-600" />
          </div>
          <div className="text-2xl font-bold text-cyan-900">
            {stats.nonTechnical}
          </div>
          <div className="text-sm text-cyan-700">Non-Technical</div>
        </div>
      </div>

      {/* Interview History List */}
      {interviewHistory?.length === 0 ? (
        <div className="text-center py-16 bg-gray-50 rounded-xl">
          <MessageSquare size={48} className="mx-auto text-gray-300 mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            No interviews yet
          </h3>
          <p className="text-gray-600 mb-4">
            Start practicing with AI-powered mock interviews
          </p>
          <button
            onClick={() => navigate("/interview")}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Start an Interview
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {interviewHistory.map((interview, index) => {
            const statusInfo = getStatusBadge(interview.status);
            const isExpanded = expandedInterview === index;

            return (
              <div
                key={interview._id || index}
                className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {interview.topic}
                      </h3>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${getTypeColor(
                          interview.interviewType
                        )}`}
                      >
                        {interview.interviewType}
                      </span>
                      <span
                        className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${statusInfo.bg} ${statusInfo.text}`}
                      >
                        {statusInfo.icon}
                        <span>{statusInfo.label}</span>
                      </span>
                    </div>
                    {interview.context && (
                      <p className="text-sm text-gray-600">
                        {interview.context}
                      </p>
                    )}
                  </div>
                  {interview.performanceMetrics?.overallScore && (
                    <div className="text-right ml-4">
                      <div className="text-3xl font-bold text-blue-600">
                        {interview.performanceMetrics.overallScore}%
                      </div>
                      <div className="text-sm text-gray-500">Overall Score</div>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div className="flex items-center space-x-2 text-gray-600">
                    <Clock size={16} />
                    <div>
                      <div className="text-sm font-semibold text-gray-900">
                        {formatDuration(interview.duration)}
                      </div>
                      <div className="text-xs">Duration</div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 text-gray-600">
                    <MessageSquare size={16} />
                    <div>
                      <div className="text-sm font-semibold text-gray-900">
                        {interview.conversation?.length || 0}
                      </div>
                      <div className="text-xs">Messages</div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 text-gray-600">
                    <Target size={16} />
                    <div>
                      <div className="text-sm font-semibold text-gray-900">
                        {interview.questionsAsked?.length || 0}
                      </div>
                      <div className="text-xs">Questions</div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 text-gray-600">
                    <Calendar size={16} />
                    <div>
                      <div className="text-sm font-semibold text-gray-900">
                        {new Date(interview.startTime).toLocaleDateString()}
                      </div>
                      <div className="text-xs">Date</div>
                    </div>
                  </div>
                </div>

                {interview.performanceMetrics && interview.status === "completed" && (
                  <div className="mb-4">
                    <div className="grid grid-cols-3 gap-2">
                      <div className="bg-blue-50 rounded-lg p-3">
                        <div className="text-xs text-blue-600 mb-1">
                          Technical
                        </div>
                        <div className="text-lg font-bold text-blue-900">
                          {interview.performanceMetrics.technicalAccuracy || 0}%
                        </div>
                      </div>
                      <div className="bg-green-50 rounded-lg p-3">
                        <div className="text-xs text-green-600 mb-1">
                          Communication
                        </div>
                        <div className="text-lg font-bold text-green-900">
                          {interview.performanceMetrics.communicationSkills || 0}%
                        </div>
                      </div>
                      <div className="bg-purple-50 rounded-lg p-3">
                        <div className="text-xs text-purple-600 mb-1">
                          Problem Solving
                        </div>
                        <div className="text-lg font-bold text-purple-900">
                          {interview.performanceMetrics.problemSolving || 0}%
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                  <button
                    onClick={() =>
                      setExpandedInterview(isExpanded ? null : index)
                    }
                    className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                  >
                    {isExpanded ? "Hide Details" : "View Details"}
                  </button>
                  {interview.status === "completed" && (
                    <button
                      onClick={() => navigate(`/interview/feedback/${interview.sessionId}`)}
                      className="px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors text-sm font-medium"
                    >
                      View Feedback
                    </button>
                  )}
                </div>

                {isExpanded && interview.finalFeedback && (
                  <div className="mt-4 pt-4 border-t border-gray-100 space-y-4">
                    {interview.finalFeedback.strengths?.length > 0 && (
                      <div>
                        <h4 className="font-semibold text-green-900 mb-2">
                          Strengths:
                        </h4>
                        <ul className="space-y-1">
                          {interview.finalFeedback.strengths.map(
                            (strength, idx) => (
                              <li
                                key={idx}
                                className="text-sm text-gray-700 flex items-start"
                              >
                                <span className="text-green-600 mr-2">•</span>
                                {strength}
                              </li>
                            )
                          )}
                        </ul>
                      </div>
                    )}
                    {interview.finalFeedback.improvements?.length > 0 && (
                      <div>
                        <h4 className="font-semibold text-orange-900 mb-2">
                          Areas for Improvement:
                        </h4>
                        <ul className="space-y-1">
                          {interview.finalFeedback.improvements.map(
                            (improvement, idx) => (
                              <li
                                key={idx}
                                className="text-sm text-gray-700 flex items-start"
                              >
                                <span className="text-orange-600 mr-2">•</span>
                                {improvement}
                              </li>
                            )
                          )}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default InterviewHistoryTab;