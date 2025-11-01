export default function Services() {
  const services = [
    {
      title: "Farming",
      emoji: "🌱",
      description:
        "Sustainable crop farming techniques that maximize yield while preserving soil health and environmental balance.",
      features: [
        "Organic farming methods",
        "Crop rotation strategies",
        "Soil management",
        "Harvest optimization",
      ],
    },
    {
      title: "Cattle Grazing",
      emoji: "🐄",
      description:
        "Professional cattle rearing and grazing management for optimal livestock health and productivity.",
      features: [
        "Pasture management",
        "Cattle health care",
        "Breeding programs",
        "Dairy production",
      ],
    },
    {
      title: "Poultry",
      emoji: "🐔",
      description:
        "Modern poultry farming practices for egg and meat production with focus on animal welfare.",
      features: [
        "Layer management",
        "Broiler production",
        "Disease prevention",
        "Feed optimization",
      ],
    },
    {
      title: "Piggery",
      emoji: "🐷",
      description:
        "Comprehensive pig farming solutions from breeding to market-ready livestock.",
      features: [
        "Breeding programs",
        "Nutrition management",
        "Housing systems",
        "Market linkages",
      ],
    },
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-primary-50 to-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Services
            </h2>
            <div className="w-24 h-1 bg-primary-600 mx-auto mb-6"></div>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              We offer comprehensive agricultural services designed to empower women
              and build sustainable livelihoods.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all transform hover:-translate-y-2 duration-300"
              >
                <div className="text-6xl mb-4">{service.emoji}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center space-x-3">
                      <div className="w-5 h-5 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-primary-600 rounded-2xl p-8 md:p-12 text-center text-white">
            <h3 className="text-3xl font-bold mb-4">
              Ready to Start Your Agricultural Journey?
            </h3>
            <p className="text-xl mb-8 opacity-90">
              Join us in building a sustainable future through agriculture
            </p>
            <a
              href="#contact"
              className="inline-block px-8 py-4 bg-white text-primary-600 rounded-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105"
            >
              Contact Us Today
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
