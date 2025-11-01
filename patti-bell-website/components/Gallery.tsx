import Image from "next/image";

export default function Gallery() {
  const images = [
    {
      src: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80",
      alt: "Women working in farm fields",
      title: "Sustainable Farming",
    },
    {
      src: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=800&q=80",
      alt: "Cattle grazing in green pastures",
      title: "Cattle Grazing",
    },
    {
      src: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=800&q=80",
      alt: "Poultry farm with chickens",
      title: "Poultry Farming",
    },
    {
      src: "https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=800&q=80",
      alt: "Pig farming operations",
      title: "Piggery",
    },
    {
      src: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800&q=80",
      alt: "Fresh vegetables from farm",
      title: "Fresh Produce",
    },
    {
      src: "https://images.unsplash.com/photo-1560493676-04071c5f467b?w=800&q=80",
      alt: "Community farming activities",
      title: "Community Impact",
    },
  ];

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Gallery
            </h2>
            <div className="w-24 h-1 bg-primary-600 mx-auto mb-6"></div>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              See the impact of our work and the vibrant community we&apos;re building
              together.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((image, index) => (
              <div
                key={index}
                className="group relative aspect-square overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-white text-xl font-bold">
                      {image.title}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
