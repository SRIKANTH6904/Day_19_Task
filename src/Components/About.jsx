import Navbar from "./NavBar";

const About = () => {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-100 px-6 py-12">
        <div className="max-w-5xl mx-auto bg-white rounded-xl shadow p-10">

          {/* Title */}
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            About Our Application
          </h1>

          {/* Intro */}
          <p className="text-gray-600 text-lg mb-8">
            This application is designed to demonstrate a clean and
            professional approach to building React applications using
            modern development practices.
          </p>

          {/* Sections */}
          <div className="space-y-6">

            <div>
              <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                Purpose
              </h2>
              <p className="text-gray-600">
                The goal of this project is to showcase component-based
                architecture, smooth navigation, and consistent UI styling
                using Tailwind CSS.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                Key Features
              </h2>
              <ul className="list-disc list-inside text-gray-600 space-y-1">
                <li>Reusable and modular React components</li>
                <li>Routing with React Router</li>
                <li>Login and logout navigation flow</li>
                <li>Responsive layout with Tailwind CSS</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                Technology Stack
              </h2>
              <p className="text-gray-600">
                This project is built using React (JSX), React Router,
                and Tailwind CSS to ensure performance, scalability,
                and maintainable code.
              </p>
            </div>

          </div>

          {/* Footer */}
          <div className="mt-10 pt-6 border-t text-sm text-gray-400">
            © 2025 ReactApp. All rights reserved.
          </div>

        </div>
      </main>
    </>
  );
};

export default About;
