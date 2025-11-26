"use client";

import { FaCalendarAlt, FaClock } from "react-icons/fa";
import Link from "next/link";

export default function Dashboard() {
  const updates = [
    {
      id: "FB001",
      title: "Loan Service issue",
      status: "Resolved",
      statusColor: "text-green-600",
      description:
        "Your Feedback has been resolved yesterday at 4:00pm.",
      date: "Nov 12 2025",
      time: "4:00pm",
    },
    {
      id: "FB002",
      title: "Loan Service issue",
      status: "Resolved",
      statusColor: "text-green-600",
      description:
        "Your Feedback has been resolved yesterday at 4:00pm.",
      date: "Nov 12 2025",
      time: "4:00pm",
    },
    {
      id: "FB003",
      title: "Loan Service issue",
      status: "Resolved",
      statusColor: "text-green-600",
      description:
        "Your Feedback has been resolved yesterday at 4:00pm.",
      date: "Nov 12 2025",
      time: "4:00pm",
    },
  ];

  const announcements = [
    {
      title: "New branch opened around Arat Kilo Branch",
      date: "Tue Nov 12 2025",
      description:
        "A new branch is opened around Arat Kilo and it's our 115th branch. Fully functional and ready to serve 24/7.",
    },
    {
      title: "New branch opened around Arat Kilo Branch",
      date: "Tue Nov 12 2025",
      description:
        "A new branch is opened around Arat Kilo and it's our 115th branch. Fully functional and ready to serve 24/7.",
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8 px-4 lg:px-10">
      {/* ================= LEFT SECTION — Recent Updates ================= */}
      <div className="lg:col-span-2">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Recent Updates</h2>
          <Link href='/feedbacks'><span className="text-sm text-gray-500 cursor-pointer">see all</span></Link>
        </div>

        {/* Main container card */}
        <div className="bg-white rounded-xl shadow p-6 border border-gray-200">
          {updates.map((item, i) => (
            <div key={i}>
              {/* Single update row */}
              <div className="py-5">
                {/* Top Row: ID + STATUS RIGHT */}
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-600">
                    {item.id}
                  </span>

                  <span
                    className={`text-sm font-medium bg-green-100 px-3 py-1 rounded-full ${item.statusColor}`}
                  >
                    {item.status}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold ">{item.title}</h3>

                {/* Description */}
                <p className="text-gray-600 text-sm mt-1">
                  {item.description}
                </p>

                {/* Date / Time row */}
                <div className="flex items-center gap-6 mt-4 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <FaCalendarAlt size={14} />
                    {item.date}
                  </div>

                  <div className="flex items-center gap-2">
                    <FaClock size={14} />
                    {item.time}
                  </div>
                </div>
              </div>

              {/* Divider except last item */}
              {i !== updates.length - 1 && (
                <div className="border-b border-gray-200"></div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ================= RIGHT SECTION — Announcements ================= */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Announcements</h2>

        {/* Mobile: horizontal scroll */}
        <div className="flex lg:flex-col gap-4 overflow-x-auto pb-3 scrollbar-hide">
          {announcements.map((a, i) => (
            <div
              key={i}
              className="bg-green-100 p-5 rounded-xl min-w-[85%] lg:min-w-full"
            >
              <h3 className="font-semibold text-lg">{a.title}</h3>
              <p className="text-xs text-gray-500 mt-1">{a.date}</p>
              <p className="text-sm text-gray-700 mt-2">{a.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
