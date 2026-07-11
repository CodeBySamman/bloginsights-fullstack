import React from "react";

const About = () => {
  return (
    <div className="bg-gray-50 min-h-screen flex items-center justify-center px-4 py-6">
      <div className="max-w-5xl w-full bg-white shadow-xl rounded-3xl p-6 md:p-12">

        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-5xl font-bold text-gray-800">
            About <span className="text-indigo-600">BlogInsights</span>
          </h1>
          <p className="mt-3 text-gray-500 text-sm md:text-base">
            A modern platform to share knowledge, ideas, and insights with the world.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 gap-10 items-center">

          {/* Left Side Text */}
          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Who We Are
            </h2>

            <p className="text-gray-600 leading-relaxed mb-4">
              <span className="font-semibold text-indigo-600">BlogInsights</span> is a
              modern blogging platform built for creators, developers, and thinkers.
              Our mission is to make sharing knowledge simple, fast, and beautiful.
            </p>

            <p className="text-gray-600 leading-relaxed mb-4">
              Whether you're writing about technology, lifestyle, or personal experiences,
              BlogInsights gives you a clean space to express your ideas without distraction.
            </p>

            <p className="text-gray-600 leading-relaxed">
              Built with modern web technologies, we focus on speed, responsiveness,
              and user-friendly experience across all devices.
            </p>
          </div>

          {/* Right Side Card */}
          <div className="bg-indigo-50 rounded-2xl p-6 shadow-md">
            <h3 className="text-xl font-semibold text-indigo-700 mb-4">
              Why BlogInsights?
            </h3>

            <ul className="space-y-3 text-gray-700">
              <li>✨ Clean & modern UI experience</li>
              <li>⚡ Fast and responsive performance</li>
              <li>📱 Mobile-first design</li>
              <li>🛠 Easy blog creation & management</li>
              <li>🔐 Secure authentication system</li>
            </ul>
          </div>
        </div>

        {/* Footer Note */}
        <div className="text-center mt-12 border-t pt-6">
          <p className="text-gray-500 text-sm">
            Built with ❤️ for creators who love to share ideas.
          </p>
        </div>

      </div>
    </div>
  );
};

export default About;
