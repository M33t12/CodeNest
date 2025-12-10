// components/Profile/QuizHistoryTab.jsx
import React, { useState } from "react";
import {
  Brain,
  Trophy,
  Clock,
  Calendar,
  Target,
  TrendingUp,
  BarChart3,
  RefreshCw,
} from "lucide-react";
import { useAIStore } from "../../store/aiStore";
import { useNavigate } from "react-router-dom";

const QuizHistoryTab = () => {
  const { quizHistory, isLoading, reAttemptQuiz } = useAIStore();
  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const navigate = useNavigate();

  const getScoreColor = (score) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  const getScoreBadgeColor = (score) => {
    if (score >= 80) return "bg-green-100 text-green-800 border-green-200";
    if (score >= 60) return "bg-yellow-100 text-yellow-800 border-yellow-200";
    return "bg-red-100 text-red-800 border-red-200";
  };

  const getGrade = (score) => {
    if (score >= 90) return "A+";
    if (score >= 80) return "A";
    if (score >= 70) return "B";
    if (score >= 60) return "C";
    if (score >= 50) return "D";
    return "F";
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

  const stats = {
    total: quizHistory?.length || 0,
    avgScore:
      quizHistory?.length > 0
        ? Math.round(
            quizHistory.reduce((sum, quiz) => sum + (quiz.score || 0), 0) /
              quizHistory.length
          )
        : 0,
    totalQuestions: quizHistory?.reduce(
      (sum, quiz) => sum + (quiz.totalQuestions || 0),
      0
    ),
    totalCorrect: quizHistory?.reduce(
      (sum, quiz) => sum + (quiz.correctAnswers || 0),
      0
    ),
  };

  const handleRetake = async (quizId) => {
    try {
      await reAttemptQuiz(quizId);
      navigate("/quiz");
    } catch (error) {
      console.error("Failed to retake quiz:", error);
    }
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
        <h2 className="text-2xl font-bold text-gray-900">Quiz History</h2>
        <p className="text-gray-600 mt-1">
          Track your performance and progress across all quizzes
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-5 border border-blue-200">
          <div className="flex items-center justify-between mb-2">
            <Brain size={24} className="text-blue-600" />
          </div>
          <div className="text-2xl font-bold text-blue-900">{stats.total}</div>
          <div className="text-sm text-blue-700">Total Quizzes</div>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-5 border border-green-200">
          <div className="flex items-center justify-between mb-2">
            <TrendingUp size={24} className="text-green-600" />
          </div>
          <div className="text-2xl font-bold text-green-900">
            {stats.avgScore}%
          </div>
          <div className="text-sm text-green-700">Average Score</div>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-5 border border-purple-200">
          <div className="flex items-center justify-between mb-2">
            <Target size={24} className="text-purple-600" />
          </div>
          <div className="text-2xl font-bold text-purple-900">
            {stats.totalQuestions}
          </div>
          <div className="text-sm text-purple-700">Total Questions</div>
        </div>

        <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-5 border border-orange-200">
          <div className="flex items-center justify-between mb-2">
            <Trophy size={24} className="text-orange-600" />
          </div>
          <div className="text-2xl font-bold text-orange-900">
            {stats.totalCorrect}
          </div>
          <div className="text-sm text-orange-700">Correct Answers</div>
        </div>
      </div>

      {/* Quiz History List */}
      {quizHistory?.length === 0 ? (
        <div className="text-center py-16 bg-gray-50 rounded-xl">
          <Brain size={48} className="mx-auto text-gray-300 mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            No quizzes taken yet
          </h3>
          <p className="text-gray-600 mb-4">
            Start your learning journey by taking your first quiz
          </p>
          <button
            onClick={() => navigate("/quiz")}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Take a Quiz
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {quizHistory.map((quiz, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {quiz.topic || quiz.subject || "General Quiz"}
                    </h3>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-bold border ${getScoreBadgeColor(
                        quiz.score
                      )}`}
                    >
                      {getGrade(quiz.score)}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">
                    {quiz.description || "No description available"}
                  </p>
                </div>
                <div className="text-right ml-4">
                  <div className={`text-3xl font-bold ${getScoreColor(quiz.score)}`}>
                    {quiz.score}%
                  </div>
                  <div className="text-sm text-gray-500">Score</div>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                <div className="flex items-center space-x-2 text-gray-600">
                  <Target size={16} />
                  <div>
                    <div className="text-sm font-semibold text-gray-900">
                      {quiz.totalQuestions}
                    </div>
                    <div className="text-xs">Questions</div>
                  </div>
                </div>

                <div className="flex items-center space-x-2 text-gray-600">
                  <Trophy size={16} />
                  <div>
                    <div className={`text-sm font-semibold ${getScoreColor(quiz.score)}`}>
                      {quiz.correctAnswers}/{quiz.totalQuestions}
                    </div>
                    <div className="text-xs">Correct</div>
                  </div>
                </div>

                <div className="flex items-center space-x-2 text-gray-600">
                  <Clock size={16} />
                  <div>
                    <div className="text-sm font-semibold text-gray-900">
                      {quiz.timeTaken || "N/A"}
                    </div>
                    <div className="text-xs">Time Taken</div>
                  </div>
                </div>

                <div className="flex items-center space-x-2 text-gray-600">
                  <Calendar size={16} />
                  <div>
                    <div className="text-sm font-semibold text-gray-900">
                      {new Date(quiz.completedAt).toLocaleDateString()}
                    </div>
                    <div className="text-xs">Completed</div>
                  </div>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex justify-between text-xs text-gray-600 mb-1">
                  <span>Accuracy</span>
                  <span>
                    {Math.round((quiz.correctAnswers / quiz.totalQuestions) * 100)}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all ${
                      quiz.score >= 80
                        ? "bg-green-500"
                        : quiz.score >= 60
                        ? "bg-yellow-500"
                        : "bg-red-500"
                    }`}
                    style={{
                      width: `${(quiz.correctAnswers / quiz.totalQuestions) * 100}%`,
                    }}
                  ></div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                <button
                  onClick={() => setSelectedQuiz(selectedQuiz === index ? null : index)}
                  className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center space-x-1"
                >
                  <BarChart3 size={16} />
                  <span>{selectedQuiz === index ? "Hide Details" : "View Details"}</span>
                </button>
                <button
                  onClick={() => handleRetake(quiz.quizId || quiz._id)}
                  className="flex items-center space-x-1 px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors text-sm font-medium"
                >
                  <RefreshCw size={14} />
                  <span>Retake Quiz</span>
                </button>
              </div>

              {/* Detailed Stats (Expandable) */}
              {selectedQuiz === index && (
                <div className="mt-4 pt-4 border-t border-gray-100 grid md:grid-cols-3 gap-4">
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="text-xs text-gray-600 mb-1">Subject</div>
                    <div className="font-semibold text-gray-900">
                      {quiz.subject || "N/A"}
                    </div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="text-xs text-gray-600 mb-1">Difficulty</div>
                    <div className="font-semibold text-gray-900">
                      {quiz.difficulty || "N/A"}
                    </div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="text-xs text-gray-600 mb-1">Attempt</div>
                    <div className="font-semibold text-gray-900">
                      #{quiz.attemptNumber || 1}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default QuizHistoryTab;