import Navbar from "./NavBar";

const Home = () => {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-100 px-6 py-12">
        <div className="max-w-6xl mx-auto">

          {/* Header Section */}
          <section className="bg-white rounded-xl shadow p-10 mb-10">
            <h1 className="text-4xl font-bold text-gray-800 mb-3">
              Dashboard Overview
            </h1>

            <p className="text-gray-600 text-lg">
              Welcome back. Manage your application, explore features,
              and navigate through the platform with ease.
            </p>
          </section>

          {/* Info Cards */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="bg-white rounded-xl shadow p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Clean Architecture
              </h3>
              <p className="text-gray-600">
                Components are structured in a clean and reusable way.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Secure Navigation
              </h3>
              <p className="text-gray-600">
                Smooth routing using React Router with controlled access.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Modern UI
              </h3>
              <p className="text-gray-600">
                Built with Tailwind CSS for fast and responsive design.
              </p>
            </div>

          </section>
        </div>
      </main>
    </>
  );
};

export default Home;
