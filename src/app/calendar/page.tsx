"use client";

import { useState, useEffect } from "react";
import { Calendar, momentLocalizer, View } from "react-big-calendar";
import moment from "moment";
import "react-big-calendar/lib/css/react-big-calendar.css";
import Navbar from "@/components/Navbar";
import PostModal from "@/components/PostModal";

const localizer = momentLocalizer(moment);

interface Post {
  id: string;
  platform: string;
  caption: string;
  scheduledAt: string;
  status: string;
  imageUrl?: string;
  hashtags?: string;
  notes?: string;
}

interface CalendarEvent {
  id: string;
  title: string;
  start: Date;
  end: Date;
  resource: Post;
}

const statusColors: Record<string, string> = {
  Draft: "#6B7280",
  Scheduled: "#F59E0B",
  Published: "#10B981",
};

export default function CalendarPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [currentView, setCurrentView] = useState<View>("month");

  const fetchPosts = async () => {
    setLoading(true);
    const res = await fetch("/api/posts");
    const data = await res.json();
    setPosts(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const events: CalendarEvent[] = posts.map((post) => ({
    id: post.id,
    title: `${post.platform}: ${post.caption.slice(0, 30)}...`,
    start: new Date(post.scheduledAt),
    end: new Date(post.scheduledAt),
    resource: post,
  }));

  const handleSelectSlot = ({ start }: { start: Date }) => {
    setSelectedDate(start);
    setSelectedPost(null);
    setIsModalOpen(true);
  };

  const handleSelectEvent = (event: CalendarEvent) => {
    setSelectedPost(event.resource);
    setSelectedDate(undefined);
    setIsModalOpen(true);
  };

  const eventStyleGetter = (event: CalendarEvent) => {
    const color = statusColors[event.resource.status] || "#3B82F6";
    return {
      style: {
        backgroundColor: color,
        borderRadius: "6px",
        border: "none",
        color: "white",
        fontSize: "12px",
        padding: "2px 6px",
      },
    };
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              Content Calendar
            </h1>
            <p className="text-gray-500 mt-1">
              Click any date to schedule a post
            </p>
          </div>
          <button
            onClick={() => {
              setSelectedPost(null);
              setSelectedDate(new Date());
              setIsModalOpen(true);
            }}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition"
          >
            + New Post
          </button>
        </div>

        {/* Legend */}
        <div className="flex gap-4 mb-4 flex-wrap">
          {Object.entries(statusColors).map(([status, color]) => (
            <div key={status} className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: color }}
              />
              <span className="text-sm text-gray-600">{status}</span>
            </div>
          ))}
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-96">
            <p className="text-gray-500">Loading calendar...</p>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
            <Calendar
              localizer={localizer}
              events={events}
              startAccessor="start"
              endAccessor="end"
              style={{ height: 600 }}
              onSelectSlot={handleSelectSlot}
              onSelectEvent={handleSelectEvent}
              selectable
              eventPropGetter={eventStyleGetter}
              date={currentDate}
              view={currentView}
              onNavigate={(date) => setCurrentDate(date)}
              onView={(view) => setCurrentView(view)}
            />
          </div>
        )}
      </main>

      <PostModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={fetchPosts}
        selectedDate={selectedDate}
        post={selectedPost}
      />
    </div>
  );
}