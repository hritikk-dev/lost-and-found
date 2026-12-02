import { useNavigate } from "react-router-dom";
// import ReportLost from "./Report_Lost";
function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white text-slate-900">

      {/* HEADER */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <nav className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">

          {/* Logo */}
          <span className="text-2xl font-bold text-blue-700">
            🎒 I FOUND
            <span className="block text-xs text-gray-500 font-normal">
              Never Lose Hope
            </span>
          </span>

          {/* Navigation */}
          <div className="flex flex-wrap items-center gap-5 text-sm font-semibold">

            <button onClick={()=>{navigate("/Lost")}} className="hover:text-blue-700">Lost</button>
            <button onClick={()=>{navigate("/Found")}} className="hover:text-blue-700">Found</button>
            <button onClick={()=>{navigate("/ReportLost")}} className="hover:text-blue-700">
              Report Lost
            </button>
            <button onClick={()=>{navigate("/ReportFound")}} className="hover:text-blue-700">
              Report Found
            </button>
            

            <button
              onClick={()=>{navigate("/login")}}
              className="border border-blue-700 text-blue-700 px-5 py-2 rounded-lg hover:bg-blue-50"
            >
              Login
            </button>

            <button
              onClick={()=>{navigate("/signup")}} className="bg-blue-700 text-white px-5 py-2 rounded-lg hover:bg-blue-800"
            >
              Sign Up
            </button>

          </div>
        </nav>
      </header>


      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-rose-50 via-yellow-50 to-lime-100">

        <div className="max-w-7xl mx-auto px-6 py-20 md:py-28 grid md:grid-cols-2 gap-12 items-center">

          {/* Left Content */}
          <div>

            <p className="text-blue-700 font-semibold mb-5 tracking-wide">
              CAMPUS LOST & FOUND COMMUNITY
            </p>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight text-black">
              Find &<br />
              Recover<br />
              <span className="text-green-700">With Ease.</span>
            </h1>

            <p className="text-gray-600 mt-6 text-lg max-w-lg leading-relaxed">
              Experience effortless recovery with our dedicated
              lost and found service. Find your belongings or
              help someone find theirs.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">

              <button
                onClick={()=>{navigate("/lost")}}
                className="bg-blue-700 text-white px-7 py-3 rounded-lg font-semibold hover:bg-blue-800 transition"
              >
                Explore Items →
              </button>

              <button
                onClick={()=>{navigate("/report-lost")}}
                className="border-2 border-blue-700 text-blue-700 px-7 py-3 rounded-lg font-semibold hover:bg-blue-50 transition"
              >
                Report an Item
              </button>

            </div>

          </div>


          {/* Right Content */}
          <div className="flex flex-col items-center gap-7">

            {/* Lost Button */}
            <button
              
              onClick={()=>{navigate("/lost")}}
              className="w-full max-w-xs bg-gradient-to-r from-red-500 to-orange-500 text-white p-5 rounded-xl shadow-lg flex justify-between items-center hover:scale-105 transition"
            >
              <span className="text-2xl font-semibold">Lost</span>
              <span className="text-4xl">🎒</span>
            </button>

            {/* Found Button */}
            <button
              onClick={()=>{navigate("/found")}}
              className="w-full max-w-xs bg-gradient-to-r from-green-500 to-emerald-700 text-white p-5 rounded-xl shadow-lg flex justify-between items-center hover:scale-105 transition"
            >
              <span className="text-2xl font-semibold">Found</span>
              <span className="text-4xl">🔍</span>
            </button>


            {/* Item Cards */}
            <div className="flex items-center justify-center mt-5">

              <div className="bg-white rounded-xl shadow-xl p-5 -rotate-6">
                <span className="text-6xl">💻</span>
                <p className="text-center text-sm font-semibold mt-2">
                  Laptop
                </p>
              </div>

              <div className="bg-white rounded-xl shadow-xl p-5 z-10 -mx-4 rotate-3">
                <span className="text-6xl">🎒</span>
                <p className="text-center text-sm font-semibold mt-2">
                  Backpack
                </p>
              </div>

              <div className="bg-white rounded-xl shadow-xl p-5 rotate-6">
                <span className="text-6xl">⌚</span>
                <p className="text-center text-sm font-semibold mt-2">
                  Watch
                </p>
              </div>

            </div>

          </div>

        </div>
      </section>


      {/* HOW IT WORKS */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="text-center mb-14">
          <p className="text-blue-700 font-semibold">OUR PROCESS</p>

          <h2 className="text-3xl md:text-4xl font-bold mt-3">
            How It Works
          </h2>

          <p className="text-gray-500 mt-3">
            Recover your belongings in four simple steps.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-7">

          {[
            ["📢", "Report", "Report your lost or found item."],
            ["🔍", "Search", "Search through available items."],
            ["🤝", "Claim", "Send a claim request to the owner."],
            ["🎉", "Recover", "Get your belongings back."]
          ].map((item, index) => (

            <div
              key={index}
              className="bg-slate-50 border border-gray-100 rounded-2xl p-7 text-center hover:shadow-lg transition"
            >
              <div className="text-5xl mb-5">{item[0]}</div>

              <h3 className="text-xl font-bold mb-2">
                {item[1]}
              </h3>

              <p className="text-gray-500 text-sm">
                {item[2]}
              </p>

            </div>

          ))}

        </div>
      </section>


      {/* FOOTER */}
      <footer className="bg-slate-950 text-white">

        <div className="max-w-7xl mx-auto px-6 py-14 grid sm:grid-cols-2 md:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold text-blue-400">
              🎒 I FOUND
            </h2>

            <p className="text-gray-400 mt-4 text-sm leading-relaxed">
              Helping students reconnect with their
              lost belongings and building a better
              campus community.
            </p>
          </div>

          {/* Site */}
          <div>
            <h3 className="font-bold text-lg mb-4 ">Site</h3>

            <div className="flex flex-col gap-3 text-gray-400 text-sm">
              <span className="hover:text-white cursor-default">Lost</span>
              <span className="hover:text-white cursor-default">Report Lost</span>
              <span className="hover:text-white cursor-default">Found</span>
              <span className="hover:text-white cursor-default">Report Found</span>
            </div>
          </div>

          {/* Help */}
          <div>
            <h3 className="font-bold text-lg mb-4">Help</h3>

            <div className="flex flex-col gap-3 text-gray-400 text-sm">
              <span className="hover:text-white cursor-default">Customer Support </span>
              <span className="hover:text-white cursor-default">Terms & Conditions</span>
              <span className="hover:text-white cursor-default">Privacy Policy</span>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-4">Contact</h3>

            <p className="text-gray-400 text-sm">
              Email: hritikdev@gmail.com
            </p>

            <p className="text-gray-400 text-sm mt-3">
              Campus Lost & Found
            </p>
          </div>

        </div>

        <div className="border-t border-gray-800 py-5 text-center text-gray-400 text-sm">
          © 2026 Campus Lost & Found. All Rights Reserved.
        </div>

      </footer>

    </div>
  );
}

export default Home;
