"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import Navbar from "@/components/Navbar";

export default function SettingsPage() {
  const { data: session } = useSession();
  const [name, setName] = useState(session?.user?.name || "");
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-3xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Settings</h1>
        <p className="text-gray-500 mb-8">Manage your account preferences</p>

        {/* Account Info */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
          <h2 className="text-lg font-bold text-gray-800 mb-4">
            Account Information
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                value={session?.user?.email || ""}
                disabled
                className="w-full border border-gray-200 rounded-lg px-4 py-2 bg-gray-50 text-gray-500 cursor-not-allowed"
              />
              <p className="text-xs text-gray-400 mt-1">Email cannot be changed</p>
            </div>
            <button
              onClick={handleSave}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition"
            >
              {saved ? "✅ Saved!" : "Save Changes"}
            </button>
          </div>
        </div>

        {/* AI Settings */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
          <h2 className="text-lg font-bold text-gray-800 mb-1">
            🎨 AI Image Generation
          </h2>
          <p className="text-gray-500 text-sm mb-4">
            Currently using Hugging Face for free AI image generation
          </p>
          <div className="bg-green-50 border border-green-200 rounded-xl p-4">
            <p className="text-green-700 text-sm font-medium">
              ✅ Hugging Face Connected
            </p>
            <p className="text-green-600 text-xs mt-1">
              Model: Stable Diffusion XL — Free tier active
            </p>
          </div>
        </div>

        {/* Platform Info */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-bold text-gray-800 mb-4">
            📱 Supported Platforms
          </h2>
          <div className="space-y-3">
            {[
              { name: "Twitter", color: "bg-blue-100 text-blue-700", icon: "🐦" },
              { name: "LinkedIn", color: "bg-indigo-100 text-indigo-700", icon: "💼" },
              { name: "Instagram", color: "bg-pink-100 text-pink-700", icon: "📸" },
            ].map((platform) => (
              <div
                key={platform.name}
                className="flex items-center justify-between border border-gray-100 rounded-xl p-3"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">{platform.icon}</span>
                  <span className="font-medium text-gray-700">{platform.name}</span>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full font-medium ${platform.color}`}>
                  Active
                </span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}