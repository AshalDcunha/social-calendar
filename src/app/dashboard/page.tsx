"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Link from "next/link";

interface AnalyticsData {
  totalPosts: number;
  publishedPosts: number;
  scheduledPosts: number;
  draftPosts: number;
  totalImpressions: number;
  engagementRate: string;
  bestPost: any;
  recentPosts: any[];
}

export default function DashboardPage() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch("/api/analytics");
      const json = await res.json();
      setData(json);
      setLoading(false);
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center h-96">
          <p className="text-gray-500">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              Dashboard 👋
            </h1>
            <p className="text-gray-500 mt-1">
              Welcome to your social media command center
            </p>
          </div>
          <Link
            href="/calendar"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition"
          >
            + New Post
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <p className="text-sm text-gray-500">Total Posts</p>
            <p className="text-3xl font-bold text-gray-800 mt-1">
              {data?.totalPosts}
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <p className="text-sm text-gray-500">Total Impressions</p>
            <p className="text-3xl font-bold text-blue-600 mt-1">
              {data?.totalImpressions.toLocaleString()}
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <p className="text-sm text-gray-500">Engagement Rate</p>
            <p className="text-3xl font-bold text-green-600 mt-1">
              {data?.engagementRate}%
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <p className="text-sm text-gray-500">Scheduled</p>
            <p className="text-3xl font-bold text-purple-600 mt-1">
              {data?.scheduledPosts}
            </p>
          </div>
        </div>

        {/* Post Status Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-green-50 border border-green-200 rounded-2xl p-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center text-xl">
                ✅
              </div>
              <div>
                <p className="text-sm text-green-700">Published</p>
                <p className="text-2xl font-bold text-green-800">
                  {data?.publishedPosts}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-yellow-100 rounded-xl flex items-center justify-center text-xl">
                ⏰
              </div>
              <div>
                <p className="text-sm text-yellow-700">Scheduled</p>
                <p className="text-2xl font-bold text-yellow-800">
                  {data?.scheduledPosts}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center text-xl">
                📝
              </div>
              <div>
                <p className="text-sm text-gray-700">Drafts</p>
                <p className="text-2xl font-bold text-gray-800">
                  {data?.draftPosts}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-8">
          <h2 className="text-lg font-bold text-gray-800 mb-4">
            Quick Actions
          </h2>
          <div className="flex gap-4 flex-wrap">
            <Link
              href="/calendar"
              className="flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-3 rounded-xl hover:bg-blue-100 transition font-medium"
            >
              📅 View Calendar
            </Link>
            <Link
              href="/analytics"
              className="flex items-center gap-2 bg-purple-50 text-purple-600 px-4 py-3 rounded-xl hover:bg-purple-100 transition font-medium"
            >
              📊 View Analytics
            </Link>
            <Link
              href="/settings"
              className="flex items-center gap-2 bg-gray-50 text-gray-600 px-4 py-3 rounded-xl hover:bg-gray-100 transition font-medium"
            >
              ⚙️ Settings
            </Link>
          </div>
        </div>

        {/* Recent Posts */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-800">
              Recent Published Posts
            </h2>
            <Link
              href="/analytics"
              className="text-sm text-blue-600 hover:underline"
            >
              View all →
            </Link>
          </div>
          {data?.recentPosts.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-400 text-4xl mb-3">📭</p>
              <p className="text-gray-500">No published posts yet.</p>
              <Link
                href="/calendar"
                className="text-blue-600 hover:underline text-sm mt-1 inline-block"
              >
                Schedule your first post →
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {data?.recentPosts.map((post) => (
                <div
                  key={post.id}
                  className="flex items-center justify-between border border-gray-100 rounded-xl p-4"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-medium bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                        {post.platform}
                      </span>
                      <span className="text-xs text-gray-400">
                        {new Date(post.scheduledAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700 line-clamp-1">
                      {post.caption}
                    </p>
                  </div>
                  <div className="flex gap-4 text-xs text-gray-500 ml-4">
                    <span>👁 {post.analytics?.impressions?.toLocaleString()}</span>
                    <span>❤️ {post.analytics?.likes?.toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}