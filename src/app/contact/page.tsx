export default function Contact() {
  return (
    <section className="max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-6">Contact Me</h2>
      <form className="space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border p-2 rounded"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full border p-2 rounded"
        />
        <textarea
          placeholder="Your Message"
          rows={4}
          className="w-full border p-2 rounded"
        ></textarea>
        <button
          type="submit"
          className="w-full py-2 rounded bg-black text-white hover:bg-gray-800 transition"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}
