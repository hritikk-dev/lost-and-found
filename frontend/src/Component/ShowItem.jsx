
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

function ShowItem() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch item details from backend
  useEffect(() => {

    const fetchItem = async () => {

      try {

        const response = await fetch("http://localhost:3000/items");

        if (!response.ok) {
          throw new Error("Failed to fetch item details");
        }

        const data = await response.json();

        // Find item using MongoDB ObjectId
        const selectedItem = data.items.find(
          (item) => item._id === id
        );

        if (!selectedItem) {
          throw new Error("Item not found");
        }

        setItem(selectedItem);

      } catch (err) {

        console.log("Fetch error:", err.message);
        setError(err.message);

      } finally {

        setLoading(false);

      }
    };

    fetchItem();

  }, [id]);


  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg font-semibold text-slate-600">
          Loading item details...
        </p>
      </div>
    );
  }


  // Error state
  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <h2 className="text-xl font-bold text-red-600">
          {error}
        </h2>

        <button
          onClick={() => navigate(-1)}
          className="rounded-lg bg-blue-600 px-6 py-3 text-white"
        >
          Go Back
        </button>
      </div>
    );
  }


  return (

    <div className="min-h-screen bg-slate-100 px-4 py-12">

      <div className="mx-auto max-w-5xl">

        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-6 font-semibold text-blue-600 hover:text-blue-800"
        >
          ← Back to Lost Items
        </button>


        {/* Details Card */}
        <div className="grid overflow-hidden rounded-2xl bg-white shadow-xl md:grid-cols-2">

          {/* Image */}
          <div className="flex min-h-80 items-center justify-center bg-slate-50 p-6">

            {item.image?.url ? (

              <img
                src={item.image.url}
                alt={item.name}
                className="max-h-[450px] w-full rounded-xl object-contain"
              />

            ) : (

              <p className="text-slate-400">
                No Image Available
              </p>

            )}

          </div>


          {/* Item Information */}
          <div className="px-8 py-8">

            {/* Item Type */}
            <span className="inline-block rounded-full bg-blue-100 px-5 py-2 text-sm font-semibold uppercase text-blue-700">
              {item.itemType} Item
            </span>


            {/* Category */}
            <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-blue-600">
              {item.category}
            </p>


            {/* Name */}
            <h1 className="mt-2 text-3xl font-bold text-slate-900">
              {item.name}
            </h1>


            {/* Description */}
            <div className="mt-6">

              <h3 className="font-semibold text-slate-800">
                Description
              </h3>

              <p className="mt-2 leading-7 text-slate-600">
                {item.description || "No description available"}
              </p>

            </div>


            {/* Location */}
            <div className="mt-6 border-t border-slate-200 pt-5">

              <p className="text-sm font-semibold text-slate-400">
                LOCATION
              </p>

              <p className="mt-2 font-medium text-slate-800">
                📍 {item.location}
              </p>

            </div>


            {/* Date */}
            <div className="mt-5">

              <p className="text-sm font-semibold text-slate-400">
                DATE REPORTED
              </p>

              <p className="mt-2 font-medium text-slate-800">
                {item.date
                  ? new Date(item.date).toLocaleDateString("en-IN")
                  : "Date not available"}
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>

  );

}

export default ShowItem;
