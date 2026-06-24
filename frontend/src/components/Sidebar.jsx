import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="w-64 bg-slate-800 min-h-screen p-5">

      <h1 className="text-2xl font-bold text-white mb-8">
        Sardar Ji Admin
      </h1>

      <div className="flex flex-col gap-4">

        <Link to="/dashboard">
          <button className="w-full bg-slate-700 text-white p-3 rounded-lg hover:bg-slate-600">
            Dashboard
          </button>
        </Link>

        <Link to="/menu">
          <button className="w-full bg-slate-700 text-white p-3 rounded-lg hover:bg-slate-600">
            Menu
          </button>
        </Link>

        <Link to="/orders">
          <button className="w-full bg-slate-700 text-white p-3 rounded-lg hover:bg-slate-600">
            Orders
          </button>
        </Link>

      </div>

    </div>
  );
}

export default Sidebar;