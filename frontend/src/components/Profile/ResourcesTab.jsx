// components/Profile/ResourcesTab.jsx
import React, { useState } from "react";
import {
  BookOpen,
  FileText,
  Image,
  Link as LinkIcon,
  Clock,
  Eye,
  Download,
  Star,
  AlertCircle,
  CheckCircle,
  XCircle,
  Filter,
} from "lucide-react";
import { useResourceStore } from "../../store/resourceStore";
import { useNavigate } from "react-router-dom";

const ResourcesTab = () => {
  const { userResources, isLoading } = useResourceStore();
  const [statusFilter, setStatusFilter] = useState("all");
  const navigate = useNavigate();

  const getResourceIcon = (type) => {
    const iconMap = {
      pdf: <FileText size={20} className="text-red-500" />,
      image: <Image size={20} className="text-blue-500" />,
      link: <LinkIcon size={20} className="text-green-500" />,
      blog: <BookOpen size={20} className="text-purple-500" />,
      markdown: <FileText size={20} className="text-orange-500" />,
    };
    return iconMap[type] || <FileText size={20} />;
  };

  const getStatusBadge = (status) => {
    const statusMap = {
      pending: {
        bg: "bg-yellow-100",
        text: "text-yellow-800",
        icon: <Clock size={14} />,
        label: "Pending",
      },
      approved: {
        bg: "bg-green-100",
        text: "text-green-800",
        icon: <CheckCircle size={14} />,
        label: "Approved",
      },
      rejected: {
        bg: "bg-red-100",
        text: "text-red-800",
        icon: <XCircle size={14} />,
        label: "Rejected",
      },
    };
    return statusMap[status] || statusMap.pending;
  };

  const filteredResources =
    statusFilter === "all"
      ? userResources
      : userResources?.filter((r) => r.status === statusFilter);

  const stats = {
    total: userResources?.length || 0,
    pending:
      userResources?.filter((r) => r.status === "pending").length || 0,
    approved:
      userResources?.filter((r) => r.status === "approved").length || 0,
    rejected:
      userResources?.filter((r) => r.status === "rejected").length || 0,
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
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">My Resources</h2>
          <p className="text-gray-600 mt-1">
            Manage your uploaded learning resources
          </p>
        </div>
        {/* <button
          onClick={() => navigate("/resources/")}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
        >
          Upload New Resource
        </button> */}
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
          <div className="text-sm text-gray-600">Total</div>
        </div>
        <div className="bg-yellow-50 rounded-lg p-4">
          <div className="text-2xl font-bold text-yellow-600">
            {stats.pending}
          </div>
          <div className="text-sm text-yellow-600">Pending</div>
        </div>
        <div className="bg-green-50 rounded-lg p-4">
          <div className="text-2xl font-bold text-green-600">
            {stats.approved}
          </div>
          <div className="text-sm text-green-600">Approved</div>
        </div>
        <div className="bg-red-50 rounded-lg p-4">
          <div className="text-2xl font-bold text-red-600">
            {stats.rejected}
          </div>
          <div className="text-sm text-red-600">Rejected</div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex space-x-2 mb-6 border-b border-gray-200">
        {["all", "pending", "approved", "rejected"].map((filter) => (
          <button
            key={filter}
            onClick={() => setStatusFilter(filter)}
            className={`px-4 py-2 font-medium capitalize transition-all ${
              statusFilter === filter
                ? "text-blue-600 border-b-2 border-blue-600"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Resources List */}
      {filteredResources?.length === 0 ? (
        <div className="text-center py-16 bg-gray-50 rounded-xl">
          <BookOpen size={48} className="mx-auto text-gray-300 mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            No resources found
          </h3>
          <p className="text-gray-600 mb-4">
            {statusFilter === "all"
              ? "You haven't uploaded any resources yet"
              : `No ${statusFilter} resources`}
          </p>
          <button
            onClick={() => navigate("/resources")}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Upload Your First Resource
          </button>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {filteredResources?.map((resource) => {
            const statusInfo = getStatusBadge(resource.status);
            return (
              <div
                key={resource._id}
                className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => navigate(`/resources/${resource._id}`)}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-start space-x-3 flex-1">
                    <div className="p-2 bg-gray-50 rounded-lg">
                      {getResourceIcon(resource.primaryType)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 truncate">
                        {resource.name}
                      </h3>
                      <p className="text-sm text-gray-600 mt-1">
                        {resource.subject}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${statusInfo.bg} ${statusInfo.text}`}
                  >
                    {statusInfo.icon}
                    <span>{statusInfo.label}</span>
                  </span>
                </div>

                <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                  <div className="flex items-center space-x-1">
                    <Eye size={14} />
                    <span>{resource.views || 0}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Download size={14} />
                    <span>{resource.downloads || 0}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star size={14} className="text-yellow-500" />
                    <span>{resource.averageRating?.toFixed(1) || "0.0"}</span>
                  </div>
                </div>

                {resource.status === "rejected" && resource.rejectionReason && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-3 mt-3">
                    <div className="flex items-start space-x-2">
                      <AlertCircle size={16} className="text-red-600 mt-0.5" />
                      <div className="flex-1">
                        <p className="text-xs font-medium text-red-900">
                          Rejection Reason:
                        </p>
                        <p className="text-xs text-red-700 mt-1">
                          {resource.rejectionReason}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="text-xs text-gray-500 mt-3">
                  Uploaded {new Date(resource.createdAt).toLocaleDateString()}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ResourcesTab;