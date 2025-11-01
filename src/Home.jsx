import { FaTools, FaCogs, FaIndustry, FaBolt } from "react-icons/fa";

export default function HomePage() {
  const products = [
    {
      id: 1,
      name: "Precision Tools",
      icon: <FaTools className="text-5xl text-yellow-400" />,
      desc: "High-quality industrial tools for manufacturing and maintenance.",
    },
    {
      id: 2,
      name: "Machinery Parts",
      icon: <FaCogs className="text-5xl text-yellow-400" />,
      desc: "Durable and efficient machine components built for performance.",
    },
    {
      id: 3,
      name: "Automation Systems",
      icon: <FaIndustry className="text-5xl text-yellow-400" />,
      desc: "Smart automation solutions for modern industrial environments.",
    },
    {
      id: 4,
      name: "Electrical Equipment",
      icon: <FaBolt className="text-5xl text-yellow-400" />,
      desc: "Reliable and energy-efficient electrical products for heavy-duty use.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#003366] to-[#00111f] text-white flex flex-col items-center py-16 px-6">
      {/* Header Section */}
      <h1 className="text-5xl font-extrabold text-yellow-400 mb-4">
        Bharat Industries
      </h1>
      <p className="text-lg text-gray-300 mb-10 text-center max-w-2xl">
        Leading manufacturer and supplier of industrial tools, machinery parts,
        and automation systems designed for durability and innovation.
      </p>

      {/* Product Catalog */}
      <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((item) => (
          <div
            key={item.id}
            className="bg-[#002244] rounded-2xl p-6 text-center shadow-lg hover:shadow-yellow-400/30 transition-all duration-300 hover:-translate-y-2"
          >
            <div className="flex justify-center mb-4">{item.icon}</div>
            <h2 className="text-2xl font-bold text-yellow-400 mb-2">
              {item.name}
            </h2>
            <p className="text-gray-300 text-sm">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <footer className="mt-16 text-gray-400 text-sm">
        © {new Date().getFullYear()} Bharat Industries | All Rights Reserved
      </footer>
    </div>
  );
}
