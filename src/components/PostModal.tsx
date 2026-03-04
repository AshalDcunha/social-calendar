"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

interface Post {
  id?: string;
  platform: string;
  caption: string;
  scheduledAt: string;
  status: string;
  imageUrl?: string;
  hashtags?: string;
  notes?: string;
}

interface PostModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: () => void;
  selectedDate?: Date;
  post?: Post | null;
}

export default function PostModal({
  isOpen,
  onClose,
  onSave,
  selectedDate,
  post,
}: PostModalProps) {
  const [platform, setPlatform] = useState("Twitter");
  const [caption, setCaption] = useState("");
  const [scheduledAt, setScheduledAt] = useState("");
  const [status, setStatus] = useState("Draft");
  const [imageUrl, setImageUrl] = useState("");
  const [hashtags, setHashtags] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [prompt, setPrompt] = useState("");
  const [generatingImage, setGeneratingImage] = useState(false);
  const [imageError, setImageError] = useState("");

  useEffect(() => {
    if (post) {
      setPlatform(post.platform);
      setCaption(post.caption);
      setScheduledAt(
        new Date(post.scheduledAt).toISOString().slice(0, 16)
      );
      setStatus(post.status);
      setImageUrl(post.imageUrl || "");
      setHashtags(post.hashtags || "");
      setNotes(post.notes || "");
    } else {
      setPlatform("Twitter");
      setCaption("");
      setScheduledAt(
        selectedDate
          ? new Date(selectedDate).toISOString().slice(0, 16)
          : ""
      );
      setStatus("Draft");
      setImageUrl("");
      setHashtags("");
      setNotes("");
    }
    setPrompt("");
    setImageError("");
  }, [post, selectedDate]);

  const handleGenerateImage = async () => {
    if (!prompt) {
      setImageError("Please enter a prompt first");
      return;
    }
    setGeneratingImage(true);
    setImageError("");

    const res = await fetch("/api/generate-image", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt }),
    });

    const data = await res.json();

    if (!res.ok) {
      setImageError(data.error || "Failed to generate image");
      setGeneratingImage(false);
      return;
    }

    setImageUrl(data.imageUrl);
    setGeneratingImage(false);
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError("");

    if (!caption || !scheduledAt || !platform) {
      setError("Platform, caption and date are required");
      setLoading(false);
      return;
    }

    const method = post?.id ? "PUT" : "POST";
    const url = post?.id ? `/api/posts/${post.id}` : "/api/posts";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        platform,
        caption,
        scheduledAt,
        status,
        imageUrl,
        hashtags,
        notes,
      }),
    });

    if (!res.ok) {
      setError("Something went wrong. Please try again.");
      setLoading(false);
      return;
    }

    setLoading(false);
    onSave();
    onClose();
  };

  const handleDelete = async () => {
    if (!post?.id) return;
    if (!confirm("Are you sure you want to delete this post?")) return;
    await fetch(`/api/posts/${post.id}`, { method: "DELETE" });
    onSave();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-800">
              {post ? "Edit Post" : "Create Post"}
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
            >
              ×
            </button>
          </div>

          {error && (
            <div className="bg-red-50 text-red-500 p-3 rounded-lg mb-4 text-sm">
              {error}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Platform
              </label>
              <select
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>Twitter</option>
                <option>LinkedIn</option>
                <option>Instagram</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Caption
              </label>
              <textarea
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                rows={3}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Write your post caption..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Scheduled Date & Time
              </label>
              <input
                type="datetime-local"
                value={scheduledAt}
                onChange={(e) => setScheduledAt(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>Draft</option>
                <option>Scheduled</option>
                <option>Published</option>
              </select>
            </div>

            {/* AI Image Generation */}
            <div className="border border-purple-200 rounded-xl p-4 bg-purple-50">
              <label className="block text-sm font-medium text-purple-700 mb-2">
                🎨 AI Image Generation
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="flex-1 border border-purple-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="A sunset over a city skyline..."
                />
                <button
                  onClick={handleGenerateImage}
                  disabled={generatingImage}
                  className="px-3 py-2 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700 transition disabled:opacity-50 whitespace-nowrap"
                >
                  {generatingImage ? "Generating..." : "Generate"}
                </button>
              </div>

              {imageError && (
                <p className="text-red-500 text-xs mt-2">{imageError}</p>
              )}

              {generatingImage && (
                <div className="mt-3 flex items-center gap-2 text-purple-600 text-sm">
                  <div className="animate-spin w-4 h-4 border-2 border-purple-600 border-t-transparent rounded-full" />
                  Generating your image... this may take a moment
                </div>
              )}

              {imageUrl && !generatingImage && (
                <div className="mt-3">
                  <img
                    src={imageUrl}
                    alt="Generated"
                    className="w-full rounded-lg object-cover max-h-48"
                  />
                  <p className="text-xs text-purple-600 mt-1">
                    ✅ Image attached to post
                  </p>
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Hashtags (optional)
              </label>
              <input
                type="text"
                value={hashtags}
                onChange={(e) => setHashtags(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="#marketing #socialmedia"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Notes (optional)
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={2}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Internal notes..."
              />
            </div>
          </div>

          <div className="flex gap-3 mt-6">
            {post && (
              <button
                onClick={handleDelete}
                className="px-4 py-2 text-red-500 border border-red-200 rounded-lg hover:bg-red-50 transition text-sm font-medium"
              >
                Delete
              </button>
            )}
            <div className="flex gap-3 ml-auto">
              <button
                onClick={onClose}
                className="px-4 py-2 text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 transition text-sm font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm font-medium disabled:opacity-50"
              >
                {loading ? "Saving..." : post ? "Update Post" : "Create Post"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}