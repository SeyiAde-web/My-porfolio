
import dashBoardImage from "./assets/dashBoard.png";
import loginPage from "./assets/loginPage.png";
import marketProfile from "./assets/marketProfile.png";

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white">

      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-8 py-6 border-b border-gray-800">
        <h1 className="text-2xl font-bold">
          Adediji Samuel O.
        </h1>

        <div className="flex gap-6 text-gray-300">
          <a href="#projects" className="hover:text-white transition">
            Projects
          </a>

          <a href="#skills" className="hover:text-white transition">
            Skills
          </a>

          <a href="#contact" className="hover:text-white transition">
            Contact
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section className="px-6 py-24 text-center">
        <h1 className="text-5xl md:text-7xl font-bold leading-tight">
          Frontend & Mobile
          <br />
          App Developer
        </h1>

        <p className="max-w-2xl mx-auto text-gray-400 mt-8 text-lg leading-8">
          I build scalable web and mobile applications using React,
          Angular, TypeScript, Ionic, and modern frontend architecture.
        </p>

        <div className="mt-10 flex justify-center gap-4">
          <a
            href="#projects"
            className="bg-white text-black px-6 py-3 rounded-xl font-medium hover:opacity-90 transition"
          >
            View Projects
          </a>

          <a
            href="https://github.com/SeyiAde-web"
            target="_blank"
            className="border border-gray-700 px-6 py-3 rounded-xl hover:bg-gray-900 transition"
          >
            GitHub
          </a>
        </div>
      </section>

      {/* SKILLS */}
      <section
        id="skills"
        className="px-6 py-20 border-t border-gray-900"
      >
        <h2 className="text-4xl font-bold text-center mb-12">
          Tech Stack
        </h2>

        <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">

          {[
            "React",
            "Next.js",
            "JavaScript",
            "TypeScript",
            "Angular",
            "Ionic",
            "React Native",
            "Redux",
            "RxJS",
            "Tailwind CSS",
            "REST APIs",
          ].map((skill) => (
            <div
              key={skill}
              className="bg-gray-900 px-5 py-3 rounded-xl border border-gray-800 hover:border-gray-600 transition"
            >
              {skill}
            </div>
          ))}

        </div>
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        className="px-6 py-20 border-t border-gray-900"
      >
        <h2 className="text-4xl font-bold text-center mb-14">
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 max-w-7xl mx-auto">

          {/* PROJECT 1 */}
          <div className="bg-gray-900 rounded-2xl overflow-hidden border border-gray-800 hover:border-gray-600 transition">

            <div className="relative w-full h-64 bg-black">
              <img
                src={marketProfile}
                alt="Market Profile"
                fill
                className="object-contain p-4"
              />
            </div>

            <div className="p-6">

              <h3 className="text-2xl font-semibold">
                User Market Profile System
              </h3>

              <p className="text-gray-400 mt-4 leading-7">
                Built and implemented mobile application interfaces,
                profile synchronization systems, API integrations,
                and scalable frontend architecture.
              </p>

              <div className="flex gap-3 mt-6 flex-wrap">
                <span className="bg-black px-3 py-1 rounded-lg text-sm">
                  Angular
                </span>

                <span className="bg-black px-3 py-1 rounded-lg text-sm">
                  Ionic
                </span>

                <span className="bg-black px-3 py-1 rounded-lg text-sm">
                  RxJS
                </span>
              </div>

            </div>
          </div>

          {/* PROJECT 2 */}
          <div className="bg-gray-900 rounded-2xl overflow-hidden border border-gray-800 hover:border-gray-600 transition">

            <div className="relative w-full h-64 bg-black">
              <img
                src={loginPage}
                alt="Login System"
                fill
                className="object-contain p-4"
              />
            </div>

            <div className="p-6">

              <h3 className="text-2xl font-semibold">
                User Login & Profile System
              </h3>

              <p className="text-gray-400 mt-4 leading-7">
                Developed a user login and profile management system
                with React, Axios, and Tailwind CSS.
              </p>

              <div className="flex gap-3 mt-6 flex-wrap">
                <span className="bg-black px-3 py-1 rounded-lg text-sm">
                  React
                </span>

                <span className="bg-black px-3 py-1 rounded-lg text-sm">
                  Axios
                </span>

                <span className="bg-black px-3 py-1 rounded-lg text-sm">
                  Tailwind
                </span>
              </div>

            </div>
          </div>

          {/* PROJECT 3 */}
          <div className="bg-gray-900 rounded-2xl overflow-hidden border border-gray-800">

            <div className="w-full h-64 bg-black overflow-hidden flex items-center justify-center border-b border-gray-800">
              <img
                src={dashBoardImage}
                alt="Dashboard"
                className="w-full h-full object-contain p-4"
              />
            </div>

            <div className="p-6">

              <h3 className="text-2xl font-semibold">
                User Dashboard Interface
              </h3>

              <p className="text-gray-400 mt-4 leading-7">
                Mobile-responsive dashboard with React, Axios,
                reusable components, and scalable frontend architecture.
              </p>

              <div className="flex gap-3 mt-6 flex-wrap">
                <span className="bg-black px-3 py-1 rounded-lg text-sm">
                  React
                </span>

                <span className="bg-black px-3 py-1 rounded-lg text-sm">
                  Axios
                </span>

                <span className="bg-black px-3 py-1 rounded-lg text-sm">
                  Tailwind
                </span>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="px-6 py-24 border-t border-gray-900 text-center"
      >
        <h2 className="text-4xl font-bold">
          Contact: 07025324882
        </h2>

        <p className="text-gray-400 mt-6">
          adedijioluwaseyi@gmail.com
        </p>

        <p className="text-gray-400 mt-2">
          github.com/SeyiAde-web
        </p>
      </section>

    </div>
  );
}