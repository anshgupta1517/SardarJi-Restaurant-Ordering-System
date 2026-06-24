import Sidebar from "../components/Sidebar";

function Dashboard() {
  return (
    <div className="flex bg-slate-900 min-h-screen">

      <Sidebar />

      <div className="flex-1 p-8 text-white">

        <h1 className="text-4xl font-bold mb-8">
          Dashboard
        </h1>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-slate-800 p-6 rounded-xl shadow-lg">
            <h2>Total Orders</h2>
            <p className="text-4xl font-bold mt-2">
              120
            </p>
          </div>

          <div className="bg-slate-800 p-6 rounded-xl shadow-lg">
            <h2>Total Revenue</h2>
            <p className="text-4xl font-bold mt-2">
              ₹45,000
            </p>
          </div>

          <div className="bg-slate-800 p-6 rounded-xl shadow-lg">
            <h2>Customers</h2>
            <p className="text-4xl font-bold mt-2">
              89
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;