const projects = [
  {
    title: "Portfolio Website",
    description: "A minimal and modern portfolio built with Next.js and Tailwind.",
  },
  {
    title: "E-commerce Store",
    description: "Responsive online shop with cart and checkout flow.",
  },
];

export default function Projects() {
  return (
    <section>
      <h2 className="text-2xl font-bold mb-6">Projects</h2>
      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((p, i) => (
          <div
            key={i}
            className="p-6 border rounded-lg shadow-sm hover:shadow-md transition"
          >
            <h3 className="text-xl font-semibold">{p.title}</h3>
            <p className="text-gray-600 mt-2">{p.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
