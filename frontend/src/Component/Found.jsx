import { useState } from "react";
import { useNavigate } from "react-router-dom";

const foundItems = [
  {
    id: 1,
    name: "Apple AirPods Case",
    category: "Electronics",
    date: "27 Nov 2026",
    location: "College Library",
    description:
      "A white AirPods charging case found on a reading table in the library.",
    image:
      "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=600",
  },
  {
    id: 2,
    name: "Blue Water Bottle",
    category: "Accessories",
    date: "26 Nov 2026",
    location: "Canteen",
    description:
      "A blue reusable water bottle found near the canteen entrance.",
    image:
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600",
  },
  {
    id: 3,
    name: "Black Backpack",
    category: "Bags",
    date: "25 Nov 2026",
    location: "Computer Lab",
    description:
      "A black backpack found under a desk in the computer laboratory.",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
  },
  {
    id: 4,
    name: "Wrist Watch",
    category: "Accessories",
    date: "24 Nov 2026",
    location: "Block A",
    description:
      "A wrist watch found near the staircase of Block A.",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
  },
  {
    id: 5,
    name: "Notebook",
    category: "Books",
    date: "23 Nov 2026",
    location: "Classroom 204",
    description:
      "A notebook found on a classroom desk after the lecture.",
    image:
      "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=600",
  },
  {
    id: 6,
    name: "Student ID Card",
    category: "ID Card",
    date: "22 Nov 2026",
    location: "Main Entrance",
    description:
      "A student identity card found near the main entrance.",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600",
  },
];

function Found() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const filteredItems = foundItems.filter((item) =>
    `${item.name} ${item.category} ${item.location}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const handleClaim = (item) => {
    alert(`Claim request for ${item.name} will be implemented soon.`);
  };

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Hero Section */}
      <section className="bg-slate-950 px-6 py-16 text-white">
        <div className="mx-auto max-w-7xl">

          <p className="mb-3 text-sm font-semibold uppercase tracking-[3px] text-blue-400">
            Campus Lost & Found
          </p>

          <h1 className="max-w-2xl text-4xl font-bold leading-tight sm:text-5xl">
            Found Something?
            <span className="block text-blue-400">
              Help It Find Its Owner.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-slate-300">
            Browse items found around your campus.
            Someone might be searching for something you recognize.
          </p>

          {/* Search Bar */}
          <div className="mt-8 flex max-w-xl items-center gap-3 rounded-xl bg-white p-2">

            <span className="pl-3 text-xl text-slate-500">
              ⌕
            </span>

            <input
              type="text"
              placeholder="Search found items..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-transparent px-2 py-3 text-sm text-slate-900 outline-none"
            />

            <button
              onClick={() => setSearch(search.trim())}
              className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Search
            </button>

          </div>
        </div>
      </section>

      {/* Found Items Section */}
      <section className="mx-auto max-w-7xl px-6 py-14">

        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">

          <div>
            <p className="mb-2 text-sm font-semibold text-blue-600">
              FOUND ITEMS
            </p>

            <h2 className="text-3xl font-bold text-slate-950">
              Recently Found
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Help return these belongings to their rightful owners.
            </p>
          </div>

          <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
            {filteredItems.length} Items Found
          </span>

        </div>

        {/* Item Cards */}
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >

              {/* Image */}
              <div className="relative h-56 overflow-hidden bg-slate-100">

                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />

                <span className="absolute left-4 top-4 rounded-full bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white">
                  Found Item
                </span>

              </div>

              {/* Card Details */}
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

                {/* Location */}
                <div className="my-5 flex items-center gap-2 border-t border-slate-100 pt-4 text-sm text-slate-600">
                  <span className="text-blue-600">●</span>
                  {item.location}
                </div>

                {/* Buttons */}
                <div className="flex gap-3">

                  <button
                    onClick={() =>
                      alert(`Details for ${item.name}`)
                    }
                    className="flex-1 rounded-lg border border-blue-600 py-3 text-sm font-semibold text-blue-600 transition hover:bg-blue-50"
                  >
                    View Details
                  </button>

                  <button
                    onClick={() => handleClaim(item)}
                    className="flex-1 rounded-lg bg-blue-600 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                  >
                    Claim Item
                  </button>

                </div>

              </div>
            </div>
          ))}

        </div>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <div className="rounded-2xl border border-slate-200 bg-white py-16 text-center">

            <h3 className="text-xl font-bold text-slate-900">
              No items found
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Try another item name, category or location.
            </p>

          </div>
        )}

      </section>

      {/* Bottom CTA */}
      <section className="bg-blue-600 px-6 py-12 text-center text-white">

        <h2 className="text-2xl font-bold">
          Found Something on Campus?
        </h2>

        <p className="mt-2 text-blue-100">
          Report it here and help someone get their belongings back.
        </p>

        <button
          onClick={() => navigate("/report-found")}
          className="mt-6 rounded-lg bg-white px-7 py-3 font-semibold text-blue-700 transition hover:bg-slate-100"
        >
          Report Found Item →
        </button>

      </section>

    </div>
  );
}

export default Found;
