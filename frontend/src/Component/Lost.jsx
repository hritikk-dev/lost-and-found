import { useState } from "react";
import {  useNavigate } from "react-router-dom";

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

function Lost() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const filteredItems = lostItems.filter((item) =>
    `${item.name} ${item.category} ${item.location}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Hero Section */}
      <section className="bg-slate-950 px-6 py-16 text-white">
        <div className="mx-auto max-w-7xl">

          <p className="mb-3 text-sm font-semibold uppercase tracking-[3px] text-blue-400">
            Campus Lost & Found
          </p>

          <h1 className="max-w-2xl text-4xl font-bold leading-tight sm:text-5xl">
            Lost Something?
            <span className="block text-blue-400">
              Let's Help You Find It.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-slate-300">
            Explore items reported lost around your campus.
            Your missing belongings might be listed here.
          </p>

          <div className="mt-8 flex max-w-xl items-center gap-3 rounded-xl bg-white p-2">
            <span className="pl-3 text-xl text-slate-500">⌕</span>

            <input
              type="text"
              placeholder="Search lost items..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-transparent px-2 py-3 text-sm text-slate-900 outline-none"
            />

            <button className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700">
              Search
            </button>
          </div>

        </div>
      </section>

      {/* Items Section */}
      <section className="mx-auto max-w-7xl px-6 py-14">

        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-semibold text-blue-600">
              LOST ITEMS
            </p>

            <h2 className="text-3xl font-bold text-slate-950">
              Recently Reported
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Browse recently reported missing belongings.
            </p>
          </div>

          <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
            {filteredItems.length} Items Found
          </span>
        </div>

        {/* Cards */}
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-56 overflow-hidden bg-slate-100">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />

                <span className="absolute left-4 top-4 rounded-full bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white">
                  Lost Item
                </span>
              </div>

              <div className="p-5">

                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                    {item.category}
                  </span>

                  <span className="text-xs text-slate-400">
                    {item.date}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-950">
                  {item.name}
                </h3>

                <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-500">
                  {item.description}
                </p>

                <div className="my-5 flex items-center gap-2 border-t border-slate-100 pt-4 text-sm text-slate-600">
                  <span className="text-blue-600">●</span>
                  {item.location}
                </div>

                <button
                  onClick={() =>
                    navigate(`/ShowItem/${item.id}`)
                  }
                  className="w-full rounded-lg border border-blue-600 py-3 text-sm font-semibold text-blue-600 transition hover:bg-blue-600 hover:text-white"
                >
                  View Details →
                </button>

              </div>
            </div>
          ))}

        </div>

        {filteredItems.length === 0 && (
          <div className="rounded-2xl border border-slate-200 bg-white py-16 text-center">
            <h3 className="text-xl font-bold text-slate-900">
              No items found
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Try searching with another item name or location.
            </p>
          </div>
        )}

      </section>

      {/* Bottom CTA */}
      <section className="bg-blue-600 px-6 py-12 text-center text-white">
        <h2 className="text-2xl font-bold">
          Can't find your lost item?
        </h2>

        <p className="mt-2 text-blue-100">
          Create a lost report so others can help you.
        </p>

        <a
          href="/report-lost"
          className="mt-6 inline-block rounded-lg bg-white px-7 py-3 font-semibold text-blue-700 transition hover:bg-slate-100"
        >
          Report Lost Item →
        </a>
      </section>

    </div>
  );
}

export default Lost;
