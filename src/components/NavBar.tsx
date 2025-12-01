"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Menu, X, Bell, Check } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  // NOTIFICATION STATE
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
      prev.map((n) => ({ ...n, read: true }))
    );
  };

  const filtered =
    activeTab === "all"
      ? notifications
      : notifications.filter((n) => !n.read);

  return (
    <nav className="left-0 w-full z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">

        {/* LEFT */}
        <div className="flex items-center space-x-1 cursor-pointer">
          <span className="text-gray-900 font-medium text-sm">Feedback</span>
          <span className="block w-8 h-[2px] bg-blue-400 mt-4 rounded-full"></span>
        </div>

        {/* CENTER MENU */}
        <div className="hidden md:flex items-center space-x-10">
          <Link href="/Dashboard" className="text-gray-800 text-sm hover:text-black">Home</Link>
          <Link href="/feedbacks" className="text-gray-800 text-sm hover:text-black">Feedbacks</Link>

          <Link
            href="/newfeedback"
            className="bg-black text-white px-6 py-2 rounded-md text-sm hover:bg-gray-900"
          >
            Add Feedback
          </Link>
        </div>

        {/* RIGHT SIDE */}
        <div className="hidden md:flex items-center space-x-4 relative">

          {/* 🔔 NOTIFICATION ICON */}
          <div
            className="relative cursor-pointer"
            onClick={() => {
              setShowNotifications(!showNotifications);
              setDropdownOpen(false);
            }}
          >
            <Bell size={22} />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                {unreadCount}
              </span>
            )}
          </div>

          {/* 🔥 POPUP */}
          {showNotifications && (
            <div className="absolute right-16 top-10 w-96 bg-white shadow-xl rounded-xl p-4 z-50">

              {/* HEADER */}
              <div className="flex justify-between items-center mb-3">
                <h4 className="font-semibold text-lg">Notifications</h4>

                <button
                  onClick={markAllAsRead}
                  className="text-sm text-gray-600 hover:text-black flex items-center gap-1"
                >
                  Mark all as Read <Check size={14} />
                </button>
              </div>

              {/* TABS */}
              <div className="flex gap-6 border-b pb-2">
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

              {/* NOTIFICATION LIST */}
              <div className="mt-3 max-h-80 overflow-y-auto flex flex-col gap-3">
                {filtered.map((n) => (
                  <div
                    key={n.id}
                    className={`p-3 rounded-xl flex gap-3 ${
                      n.read ? "bg-white" : "bg-orange-50"
                    }`}
                  >
                    {/* ICON */}
                    <div className="bg-orange-200 p-2 rounded-full h-8 w-8 flex items-center justify-center">
                      <Bell size={16} />
                    </div>

                    {/* CONTENT */}
                    <div>
                      <p className="text-sm text-gray-800">{n.text}</p>
                      <p className="text-xs text-gray-500 mt-1">{n.time}</p>
                    </div>
                  </div>
                ))}

                {filtered.length === 0 && (
                  <p className="text-center text-gray-500 text-sm py-6">
                    No notifications
                  </p>
                )}
              </div>
            </div>
          )}

          {/* PROFILE DROPDOWN */}
          <div className="relative">
            <div
              className="flex items-center space-x-2 cursor-pointer"
              onClick={() => {
                setDropdownOpen(!dropdownOpen);
                setShowNotifications(false);
              }}
            >
              <Image
                src="/user_image.jpeg"
                alt="User"
                width={40}
                height={40}
                className="rounded-full"
              />
              <ChevronDown size={18} />
            </div>

            {dropdownOpen && (
              <div className="absolute right-0 mt-3 w-40 bg-white rounded-lg shadow-lg z-50 py-2 text-sm">
                <Link href="/profile" className="block px-4 py-2 hover:bg-gray-100">Profile</Link>
                <Link href="/settings" className="block px-4 py-2 hover:bg-gray-100">Settings</Link>
                <button className="block w-full text-left px-4 py-2 hover:bg-red-100 text-red-600">
                  Logout
                </button>
              </div>
            )}
          </div>

          <Image src="/eth_flag.png" alt="ET Flag" width={30} height={20} className="rounded" />
          <span className="text-gray-800 text-sm">አማ</span>
        </div>

        {/* MOBILE BUTTON */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => {
            setIsOpen(!isOpen);
            setDropdownOpen(false);
            setShowNotifications(false);
          }}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {isOpen && (
        <div className="md:hidden bg-white border-t px-6 py-4 space-y-4 shadow-sm">
          <Link href="/" className="block text-gray-800 font-medium">Home</Link>

          <Link
            href="/newfeedback"
            className="block bg-black text-white text-center py-2 rounded-md"
          >
            Add Feedback
          </Link>

          {/* MOBILE NOTIFICATIONS */}
          <div
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <Bell size={20} />
            <span className="text-gray-800 text-sm">Notifications ({unreadCount})</span>
          </div>

          {showNotifications && (
            <div className="bg-white rounded-lg p-3 text-sm shadow-lg">
              {notifications.map((n) => (
                <div
                  key={n.id}
                  className={`p-2 mb-2 rounded-lg ${
                    n.read ? "bg-white" : "bg-orange-50"
                  }`}
                >
                  {n.text}
                  <div className="text-xs text-gray-500">{n.time}</div>
                </div>
              ))}
            </div>
          )}

          {/* MOBILE PROFILE */}
          <div
            className="flex items-center space-x-3 pt-2 cursor-pointer"
            onClick={() => setDropdownOpen(!dropdownOpen)}
          >
            <Image src="/user_image.jpeg" alt="User" width={35} height={35} className="rounded-full" />
            <span className="text-gray-800 text-sm">Profile</span>
          </div>

          {dropdownOpen && (
            <div className="bg-white rounded-lg p-2 text-sm shadow-md">
              <Link href="/profile" className="block px-3 py-2 hover:bg-gray-100">Profile</Link>
              <Link href="/settings" className="block px-3 py-2 hover:bg-gray-100">Settings</Link>
              <button className="block w-full text-left px-3 py-2 hover:bg-red-100 text-red-600">Logout</button>
            </div>
          )}

          <div className="flex items-center space-x-3 pt-4">
            <Image src="/eth_flag.png" alt="Flag" width={30} height={20} className="rounded" />
            <span className="text-gray-800 text-sm">አማ</span>
          </div>
        </div>
      )}
    </nav>
  );
}
