"use client";

import { useState } from "react";
import { Bell, Check } from "lucide-react";

export default function NotificationPopup() {
  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"all" | "unread">("all");

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      text: "Your feedback has been resolved last week at 4:00pm",
      time: "5min ago",
      read: false,
    },
    {
      id: 2,
      text: "Your feedback has been resolved last week at 4:00pm",
      time: "5min ago",
      read: false,
    },
    {
      id: 3,
      text: "Your feedback has been resolved last week at 4:00pm",
      time: "5min ago",
      read: true,
    },
  ]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllAsRead = () => {
    setNotifications((prev) =>
      prev.map((notif) => ({ ...notif, read: true }))
    );
  };

  const filtered =
    activeTab === "all"
      ? notifications
      : notifications.filter((n) => !n.read);

  return (
    <div className="relative">
      {/* Bell Icon */}
      <button
        onClick={() => setOpen(!open)}
        className="relative p-2 rounded-full hover:bg-gray-100"
      >
        <Bell size={22} />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] px-1 rounded-full">
            {unreadCount}
          </span>
        )}
      </button>

      {/* Popup */}
      {open && (
        <div className="absolute right-0 mt-3 w-96 bg-white shadow-xl rounded-xl p-4 z-50 border">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-lg">Notifications</h2>

            <button
              onClick={markAllAsRead}
              className="text-sm text-gray-500 hover:text-black flex items-center gap-1"
            >
              Mark all as Read <Check size={14} />
            </button>
          </div>

          {/* Tabs */}
          <div className="flex gap-4 border-b pb-2">
            <button
              onClick={() => setActiveTab("all")}
              className={`pb-1 ${
                activeTab === "all"
                  ? "border-b-2 border-black font-medium"
                  : "text-gray-500"
              }`}
            >
              All
            </button>

            <button
              onClick={() => setActiveTab("unread")}
              className={`pb-1 flex items-center gap-1 ${
                activeTab === "unread"
                  ? "border-b-2 border-black font-medium"
                  : "text-gray-500"
              }`}
            >
              Unread
              {unreadCount > 0 && (
                <span className="bg-gray-200 text-gray-600 text-xs px-2 rounded-full">
                  {unreadCount}
                </span>
              )}
            </button>
          </div>

          {/* Notification items */}
          <div className="mt-3 flex flex-col gap-3 max-h-80 overflow-y-auto">
            {filtered.length === 0 && (
              <p className="text-center text-gray-500 text-sm py-6">
                No notifications
              </p>
            )}

            {filtered.map((n) => (
              <div
                key={n.id}
                className={`p-3 rounded-lg border flex gap-3 items-start 
                  ${
                    n.read ? "bg-white" : "bg-orange-50"
                  } transition-all`}
              >
                <div className="bg-orange-200 p-2 rounded-full h-8 w-8 flex items-center justify-center">
                  <Bell size={16} />
                </div>
                <div>
                  <p className="text-sm text-gray-800">{n.text}</p>
                  <p className="text-xs text-gray-500 mt-1">{n.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
