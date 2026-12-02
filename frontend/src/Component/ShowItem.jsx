import React from "react";
import { useParams } from "react-router-dom";

const lostItems = [
  {
    id: 1,
    name: "Wireless Headphones",
    category: "Electronics",
    date: "25 Nov 2026",
    location: "Library Block",
    description: "Black wireless headphones with a small scratch on the case.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
  },
  {
    id: 2,
    name: "Student ID Card",
    category: "ID Card",
    date: "24 Nov 2026",
    location: "Canteen",
    description: "University student ID card lost near the canteen.",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600",
  },
  {
    id: 3,
    name: "Black Backpack",
    category: "Bags",
    date: "23 Nov 2026",
    location: "Computer Lab",
    description: "Black backpack containing notebooks and stationery.",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
  },
  {
    id: 4,
    name: "Wrist Watch",
    category: "Accessories",
    date: "22 Nov 2026",
    location: "Block A",
    description: "A black wrist watch with a round dial.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
  },
];

const ShowItem = () => {
  // it accept id from dynamic routes
  const { id } = useParams();

  const item = lostItems.find((item) => item.id === Number(id));

  if (!item) {
    return <h1>Item Not Found</h1>;
  }

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center items-center px-4 py-10">
      {/* Details Card */}
      <div className="w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-xl">
        {/* Image */}
        <div className="flex justify-center bg-slate-50 p-6">
          <img
            src={item.image}
            alt={item.name}
            className="h-64 w-64 rounded-xl object-cover shadow-md"
          />
        </div>

        {/* Item Information */}
        <div className="px-8 py-7 text-center">
          {/* Category */}
          <span className="inline-block rounded-full bg-blue-100 px-5 py-2 text-sm font-semibold uppercase tracking-wider text-blue-700">
            {item.category}
          </span>

          {/* Name */}
          <h1 className="mt-5 text-3xl font-bold text-slate-900">
            {item.name}
          </h1>

          {/* Description */}
          <p className="mx-auto mt-4 max-w-md text-base leading-7 text-slate-600">
            {item.description}
          </p>

          {/* Location */}
          <div className="mt-6 border-t border-slate-200 pt-5">
            <p className="text-sm font-semibold text-slate-400">
              LOST LOCATION
            </p>
            <p className="mt-2 text-base font-medium text-slate-800">
              📍 {item.location}
            </p>
          </div>

          {/* Date */}
          <div className="mt-5">
            <p className="text-sm font-semibold text-slate-400">
              DATE REPORTED
            </p>
            <p className="mt-2 text-base font-medium text-slate-800">
              {item.date}
            </p>
          </div>

          {/* Back Button */}
          <button
            onClick={() => window.history.back()}
            className="mt-8 w-full rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            ← Back to Lost Items
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShowItem;
