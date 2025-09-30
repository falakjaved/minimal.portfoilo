export default function Home() {
  return (
    <section className="flex flex-col items-center justify-center text-center py-20">
      <img
        src="/profile.jpg.jpg"
        alt="Falak Javed"
        className="w-32 h-32 rounded-full shadow-md mb-6"
      />
      <h2 className="text-3xl font-bold mb-2">Hi, I’m Falak 👋</h2>
      <p className="text-lg text-gray-600 max-w-xl">
        A passionate web developer focused on building clean and user-friendly
        websites with modern technologies.
      </p>
      <div className="mt-6 flex gap-4">
        <a
          href="/projects"
          className="px-4 py-2 rounded-lg bg-black text-white hover:bg-gray-800 transition"
        >
          View Projects
        </a>
        <a
          href="/contact"
          className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-100 transition"
        >
          Contact Me
        </a>
      </div>
    </section>
  );
}
