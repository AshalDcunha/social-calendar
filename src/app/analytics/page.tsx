"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";

interface AnalyticsData {
  totalPosts: number;
  publishedPosts: number;
  scheduledPosts: number;
  draftPosts: number;
  totalImpressions: number;
  totalLikes: number;
  totalComments: number;
  totalClicks: number;
  engagementRate: string;
  bestPost: any;
  recentPosts: any[];
}

export default function AnalyticsPage() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      const res = await fetch("/api/analytics");
      const json = await res.json();
      setData(json);
      setLoading(false);
    };
    fetchAnalytics();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center h-96">
          <p className="text-gray-500">Loading analytics...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-7xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Analytics</h1>
        <p className="text-gray-500 mb-8">
          Track your social media performance
        </p>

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
            <p className="text-sm text-gray-500">Published Posts</p>
            <p className="text-3xl font-bold text-purple-600 mt-1">
              {data?.publishedPosts}
            </p>
          </div>
        </div>

        {/* Second Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <p className="text-sm text-gray-500">Total Likes</p>
            <p className="text-3xl font-bold text-pink-500 mt-1">
              {data?.totalLikes.toLocaleString()}
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <p className="text-sm text-gray-500">Total Comments</p>
            <p className="text-3xl font-bold text-yellow-500 mt-1">
              {data?.totalComments.toLocaleString()}
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <p className="text-sm text-gray-500">Total Clicks</p>
            <p className="text-3xl font-bold text-orange-500 mt-1">
              {data?.totalClicks.toLocaleString()}
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <p className="text-sm text-gray-500">Scheduled Posts</p>
            <p className="text-3xl font-bold text-gray-800 mt-1">
              {data?.scheduledPosts}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Best Performing Post */}
          {data?.bestPost && (
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-lg font-bold text-gray-800 mb-4">
                🏆 Best Performing Post
              </h2>
              <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-4 border border-yellow-200">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-medium bg-yellow-200 text-yellow-800 px-2 py-1 rounded-full">
                    {data.bestPost.platform}
                  </span>
                  <span className="text-xs text-gray-500">
                    {new Date(data.bestPost.scheduledAt).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-gray-700 text-sm mb-3">
                  {data.bestPost.caption}
                </p>
                {data.bestPost.imageUrl && (
                  <img
                    src={data.bestPost.imageUrl}
                    alt="Post"
                    className="w-full h-32 object-cover rounded-lg mb-3"
                  />
                )}
                <div className="grid grid-cols-2 gap-2">
                  <div className="text-center bg-white rounded-lg p-2">
                    <p className="text-xs text-gray-500">Impressions</p>
                    <p className="font-bold text-blue-600">
                      {data.bestPost.analytics?.impressions?.toLocaleString()}
                    </p>
                  </div>
                  <div className="text-center bg-white rounded-lg p-2">
                    <p className="text-xs text-gray-500">Likes</p>
                    <p className="font-bold text-pink-500">
                      {data.bestPost.analytics?.likes?.toLocaleString()}
                    </p>
                  </div>
                  <div className="text-center bg-white rounded-lg p-2">
                    <p className="text-xs text-gray-500">Comments</p>
                    <p className="font-bold text-yellow-500">
                      {data.bestPost.analytics?.comments?.toLocaleString()}
                    </p>
                  </div>
                  <div className="text-center bg-white rounded-lg p-2">
                    <p className="text-xs text-gray-500">Clicks</p>
                    <p className="font-bold text-orange-500">
                      {data.bestPost.analytics?.clicks?.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Recent Published Posts */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-lg font-bold text-gray-800 mb-4">
              📋 Recent Published Posts
            </h2>
            {data?.recentPosts.length === 0 ? (
              <p className="text-gray-500 text-sm">
                No published posts yet. Schedule some posts and they'll appear
                here!
              </p>
            ) : (
              <div className="space-y-3">
                {data?.recentPosts.map((post) => (
                  <div
                    key={post.id}
                    className="border border-gray-100 rounded-xl p-3"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-medium bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                        {post.platform}
                      </span>
                      <span className="text-xs text-gray-400">
                        {new Date(post.scheduledAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700 mb-2 line-clamp-1">
                      {post.caption}
                    </p>
                    <div className="flex gap-3 text-xs text-gray-500">
                      <span>👁 {post.analytics?.impressions?.toLocaleString()}</span>
                      <span>❤️ {post.analytics?.likes?.toLocaleString()}</span>
                      <span>💬 {post.analytics?.comments?.toLocaleString()}</span>
                      <span>🔗 {post.analytics?.clicks?.toLocaleString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}