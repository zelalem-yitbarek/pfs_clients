"use client";

import { Users, Clock, Check, Star } from "lucide-react";

export default function FeedbackCards() {
  const cards = [
    {
      title: "Total Feedbacks",
      value: "5600+",
      icon: <Users size={32} className="text-[#0B1A46]" />,
      bg: "bg-[#DCE1F2]",
    },
    {
      title: "Pending Feedbacks",
      value: "5600+",
      icon: <Clock size={32} className="text-[#613000]" />,
      bg: "bg-[#FFC980]",
    },
    {
      title: "Resolved Feedbacks",
      value: "5600+",
      icon: <Check size={32} className="text-[#015C25]" />,
      bg: "bg-[#66FF7F]",
    },
    {
      title: "Average Ratings",
      value: "4.5",
      icon: <Star size={32} className="text-[#FFA500]" />,
      bg: "bg-[#D7E0D9]",
    },
  ];

  return (
    <div className="px-6 lg:px-10 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-6">
      {cards.map((card, i) => (
        <div
          key={i}
          className={`${card.bg} p-6 rounded-xl shadow-sm flex flex-col gap-3`}
        >
          <span className="text-lg font-semibold">{card.title}</span>

          <div className="flex justify-between items-center">
            <span className="text-4xl font-bold">{card.value}</span>
            {card.icon}
          </div>
        </div>
      ))}
    </div>
  );
}
