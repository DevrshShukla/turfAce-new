import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Calendar,
  FileImage,
  FileVideo,
  Trash2,
  Download,
  Shield,
  CheckCircle,
  XCircle,
  BarChart3,
  Search,
  Filter,
} from "lucide-react";
import { historyManager, HistoryItem } from "../lib/history";

export default function History() {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [selectedItem, setSelectedItem] = useState<HistoryItem | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<
    "all" | "image" | "video" | "deepfake" | "authentic"
  >("all");
  const [stats, setStats] = useState({ total: 0, deepfakes: 0, authentic: 0 });

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = () => {
    const historyData = historyManager.getHistory();
    setHistory(historyData);
    setStats(historyManager.getHistoryStats());
  };

  const filteredHistory = history.filter((item) => {
    const matchesSearch = item.filename
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesFilter =
      filterType === "all" ||
      (filterType === "image" && item.fileType === "image") ||
      (filterType === "video" && item.fileType === "video") ||
      (filterType === "deepfake" && item.result.isDeepfake) ||
      (filterType === "authentic" && !item.result.isDeepfake);

    return matchesSearch && matchesFilter;
  });

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this analysis?")) {
      historyManager.deleteAnalysis(id);
      loadHistory();
      if (selectedItem?.id === id) {
        setSelectedItem(null);
      }
    }
  };

  const handleClearAll = () => {
    if (
      confirm(
        "Are you sure you want to delete all analysis history? This cannot be undone.",
      )
    ) {
      historyManager.clearHistory();
      loadHistory();
      setSelectedItem(null);
    }
  };

  const downloadReport = (item: HistoryItem) => {
    const reportData = {
      id: item.id,
      filename: item.filename,
      timestamp: item.timestamp,
      result: item.result,
      fileType: item.fileType,
      fileSize: item.fileSize,
    };

    const blob = new Blob([JSON.stringify(reportData, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `deepguard-analysis-${item.filename}-${new Date(item.timestamp).toLocaleDateString()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const formatDate = (timestamp: string) => {
    return new Date(timestamp).toLocaleString();
  };

  const formatFileSize = (bytes: number) => {
    const mb = bytes / (1024 * 1024);
    return mb < 1 ? `${(bytes / 1024).toFixed(1)} KB` : `${mb.toFixed(1)} MB`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-white" />
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-white">
                Analysis History
              </h1>
              <p className="text-gray-300">
                View and manage your past deepfake analyses
              </p>
            </div>
          </div>

          {history.length > 0 && (
            <button
              onClick={handleClearAll}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors flex items-center gap-2"
            >
              <Trash2 className="w-4 h-4" />
              Clear All
            </button>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="flex items-center gap-3">
              <BarChart3 className="w-8 h-8 text-blue-400" />
              <div>
                <p className="text-2xl font-bold text-white">{stats.total}</p>
                <p className="text-gray-300">Total Analyses</p>
              </div>
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-8 h-8 text-green-400" />
              <div>
                <p className="text-2xl font-bold text-white">
                  {stats.authentic}
                </p>
                <p className="text-gray-300">Authentic</p>
              </div>
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="flex items-center gap-3">
              <XCircle className="w-8 h-8 text-red-400" />
              <div>
                <p className="text-2xl font-bold text-white">
                  {stats.deepfakes}
                </p>
                <p className="text-gray-300">Deepfakes</p>
              </div>
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="flex items-center gap-3">
              <Shield className="w-8 h-8 text-purple-400" />
              <div>
                <p className="text-2xl font-bold text-white">
                  {stats.total > 0
                    ? Math.round((stats.authentic / stats.total) * 100)
                    : 0}
                  %
                </p>
                <p className="text-gray-300">Accuracy Rate</p>
              </div>
            </div>
          </div>
        </div>

        {history.length === 0 ? (
          <div className="text-center py-16">
            <div className="p-6 bg-white/5 rounded-full w-fit mx-auto mb-4">
              <Calendar className="w-16 h-16 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">
              No Analysis History
            </h3>
            <p className="text-gray-400 mb-6">
              Start analyzing files to see your history here.
            </p>
            <Link
              to="/"
              className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105"
            >
              Start Analysis
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* History List */}
            <div className="lg:col-span-2 space-y-4">
              {/* Search and Filter */}
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search by filename..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
                <div className="relative">
                  <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <select
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value as any)}
                    className="pl-10 pr-8 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 appearance-none"
                  >
                    <option value="all">All Files</option>
                    <option value="image">Images</option>
                    <option value="video">Videos</option>
                    <option value="deepfake">Deepfakes</option>
                    <option value="authentic">Authentic</option>
                  </select>
                </div>
              </div>

              {/* History Items */}
              <div className="space-y-3">
                {filteredHistory.map((item) => (
                  <div
                    key={item.id}
                    className={`p-4 bg-white/10 backdrop-blur-sm rounded-xl border transition-all cursor-pointer ${
                      selectedItem?.id === item.id
                        ? "border-purple-500 bg-purple-500/10"
                        : "border-white/20 hover:border-white/30"
                    }`}
                    onClick={() => setSelectedItem(item)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <div className="flex-shrink-0">
                          {item.previewUrl ? (
                            <img
                              src={item.previewUrl}
                              alt={item.filename}
                              className="w-12 h-12 rounded-lg object-cover"
                            />
                          ) : (
                            <div className="w-12 h-12 bg-gray-700 rounded-lg flex items-center justify-center">
                              {item.fileType === "image" ? (
                                <FileImage className="w-6 h-6 text-gray-400" />
                              ) : (
                                <FileVideo className="w-6 h-6 text-gray-400" />
                              )}
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-white font-medium truncate">
                            {item.filename}
                          </h4>
                          <div className="flex items-center gap-4 text-sm text-gray-400">
                            <span>{formatDate(item.timestamp)}</span>
                            <span>{formatFileSize(item.fileSize)}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {item.result.isDeepfake ? (
                            <div className="px-2 py-1 bg-red-600/20 border border-red-500/50 rounded text-red-400 text-xs font-medium">
                              DEEPFAKE
                            </div>
                          ) : (
                            <div className="px-2 py-1 bg-green-600/20 border border-green-500/50 rounded text-green-400 text-xs font-medium">
                              AUTHENTIC
                            </div>
                          )}
                          <span className="text-white font-medium">
                            {item.result.confidence}%
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-4">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            downloadReport(item);
                          }}
                          className="p-2 bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 rounded-lg transition-colors"
                          title="Download Report"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(item.id);
                          }}
                          className="p-2 bg-red-600/20 hover:bg-red-600/30 text-red-400 rounded-lg transition-colors"
                          title="Delete Analysis"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {filteredHistory.length === 0 && searchTerm && (
                <div className="text-center py-8">
                  <p className="text-gray-400">
                    No analyses match your search criteria.
                  </p>
                </div>
              )}
            </div>

            {/* Details Panel */}
            <div className="lg:col-span-1">
              {selectedItem ? (
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 sticky top-8">
                  <h3 className="text-xl font-semibold text-white mb-4">
                    Analysis Details
                  </h3>

                  {/* Main Result */}
                  <div
                    className={`p-4 rounded-xl mb-6 ${
                      selectedItem.result.isDeepfake
                        ? "bg-red-600/20 border border-red-500/50"
                        : "bg-green-600/20 border border-green-500/50"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {selectedItem.result.isDeepfake ? (
                        <XCircle className="w-8 h-8 text-red-400" />
                      ) : (
                        <CheckCircle className="w-8 h-8 text-green-400" />
                      )}
                      <div>
                        <h4 className="text-lg font-bold text-white">
                          {selectedItem.result.isDeepfake
                            ? "DEEPFAKE"
                            : "AUTHENTIC"}
                        </h4>
                        <p className="text-gray-300">
                          Confidence: {selectedItem.result.confidence}%
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* File Info */}
                  <div className="space-y-3 mb-6">
                    <div>
                      <p className="text-gray-400">Filename</p>
                      <p className="text-white font-medium break-all">
                        {selectedItem.filename}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-400">Date</p>
                      <p className="text-white">
                        {formatDate(selectedItem.timestamp)}
                      </p>
                    </div>
                    <div className="flex justify-between">
                      <div>
                        <p className="text-gray-400">Type</p>
                        <p className="text-white capitalize">
                          {selectedItem.fileType}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-400">Size</p>
                        <p className="text-white">
                          {formatFileSize(selectedItem.fileSize)}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Detailed Scores */}
                  <div className="space-y-3">
                    <h4 className="text-white font-semibold">
                      Detection Scores
                    </h4>
                    {Object.entries(selectedItem.result.details).map(
                      ([key, value]) => {
                        const formatName = (name: string) => {
                          return name
                            .replace(/([A-Z])/g, " $1")
                            .replace(/^./, (str) => str.toUpperCase());
                        };

                        return (
                          <div key={key} className="space-y-1">
                            <div className="flex justify-between">
                              <span className="text-gray-300">
                                {formatName(key)}
                              </span>
                              <span className="text-white font-medium">
                                {value}%
                              </span>
                            </div>
                            <div className="w-full bg-gray-700 rounded-full h-2">
                              <div
                                className={`h-2 rounded-full ${
                                  value >= 80
                                    ? "bg-green-500"
                                    : value >= 60
                                      ? "bg-yellow-500"
                                      : "bg-red-500"
                                }`}
                                style={{ width: `${value}%` }}
                              />
                            </div>
                          </div>
                        );
                      },
                    )}
                  </div>

                  {/* Actions */}
                  <div className="mt-6 space-y-3">
                    <button
                      onClick={() => downloadReport(selectedItem)}
                      className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center justify-center gap-2"
                    >
                      <Download className="w-4 h-4" />
                      Download Report
                    </button>
                    <button
                      onClick={() => handleDelete(selectedItem.id)}
                      className="w-full px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors flex items-center justify-center gap-2"
                    >
                      <Trash2 className="w-4 h-4" />
                      Delete Analysis
                    </button>
                  </div>
                </div>
              ) : (
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
                  <div className="p-4 bg-gray-600/20 rounded-full w-fit mx-auto mb-4">
                    <Calendar className="w-8 h-8 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    Select an Analysis
                  </h3>
                  <p className="text-gray-400">
                    Click on any analysis to view detailed results.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
