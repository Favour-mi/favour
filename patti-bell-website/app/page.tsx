import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ServiceCard from "@/components/ServiceCard";
import ImageGallery from "@/components/ImageGallery";
import ContactForm from "@/components/ContactForm";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <section className="relative h-[600px] flex items-center justify-center text-white">
        <Image
          src="/hero-bg.svg"
          alt="Patti Bell Hero"
          fill
          className="object-cover"
          priority
        />
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 drop-shadow-lg">
            Patti Bell
          </h1>
          <p className="text-2xl md:text-3xl mb-8 drop-shadow-lg">
            Empowering Women Through Agriculture
          </p>
          <p className="text-xl md:text-2xl mb-8 drop-shadow-lg">
            Sustainable Farming • Cattle Grazing • Poultry • Piggery
          </p>
          <a
            href="#contact"
            className="inline-block bg-white text-green-700 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors shadow-lg"
          >
            Get In Touch
          </a>
        </div>
      </section>

      <section id="about" className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            About Patti Bell
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg text-gray-700 mb-6">
                Patti Bell is a pioneering organization dedicated to empowering women through
                sustainable agriculture and livestock farming. Located in Buwalura along the
                Kiwawu Mityana Road in Uganda, we are committed to creating opportunities for
                women to achieve economic independence and food security.
              </p>
              <p className="text-lg text-gray-700 mb-6">
                Our comprehensive programs include sustainable farming practices, cattle grazing,
                poultry farming, and piggery operations. We provide training, resources, and
                ongoing support to help women succeed in agricultural entrepreneurship.
              </p>
              <p className="text-lg text-gray-700">
                Through our initiatives, we are building a stronger, more resilient community
                where women can thrive and contribute to the economic development of Uganda.
              </p>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden shadow-xl">
              <Image
                src="/gallery/women-empowerment.svg"
                alt="Women Empowerment"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
            Our Programs
          </h2>
          <p className="text-xl text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            We offer comprehensive training and support in multiple agricultural sectors,
            empowering women to build sustainable livelihoods.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <ServiceCard
              title="Sustainable Farming"
              description="Learn modern farming techniques that promote soil health, water conservation, and sustainable crop production for long-term success."
              imageSrc="/gallery/farming.svg"
            />
            <ServiceCard
              title="Cattle Grazing"
              description="Comprehensive training in cattle management, grazing practices, and dairy production to build profitable livestock enterprises."
              imageSrc="/gallery/cattle.svg"
            />
            <ServiceCard
              title="Poultry Farming"
              description="Master poultry management, from brooding to marketing, with focus on egg and meat production for income generation."
              imageSrc="/gallery/poultry.svg"
            />
            <ServiceCard
              title="Piggery"
              description="Expert guidance in pig farming, including breeding, feeding, and health management for successful piggery operations."
              imageSrc="/gallery/piggery.svg"
            />
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-green-700 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Our Impact</h2>
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div>
              <div className="text-5xl font-bold mb-2">500+</div>
              <p className="text-xl">Women Empowered</p>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">50+</div>
              <p className="text-xl">Active Programs</p>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">100%</div>
              <p className="text-xl">Commitment to Success</p>
            </div>
          </div>
        </div>
      </section>

      <section id="gallery" className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
            Our Gallery
          </h2>
          <p className="text-xl text-center text-gray-600 mb-12">
            See our programs in action and the impact we&apos;re making in the community
          </p>
          <ImageGallery />
        </div>
      </section>

      <section id="contact" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
            Contact Us
          </h2>
          <p className="text-xl text-center text-gray-600 mb-12">
            Have questions or want to learn more? Get in touch with us today!
          </p>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Get In Touch</h3>
              <div className="space-y-4 text-lg">
                <div className="flex items-start">
                  <span className="text-2xl mr-4">📍</span>
                  <div>
                    <p className="font-semibold">Location</p>
                    <p className="text-gray-600">Buwalura - Kiwawu Mityana Road</p>
                    <p className="text-gray-600">Mityana, Uganda</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="text-2xl mr-4">📞</span>
                  <div>
                    <p className="font-semibold">Phone</p>
                    <p className="text-gray-600">0782325924</p>
                    <p className="text-gray-600">0702941284</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="text-2xl mr-4">⏰</span>
                  <div>
                    <p className="font-semibold">Working Hours</p>
                    <p className="text-gray-600">Monday - Friday: 8:00 AM - 5:00 PM</p>
                    <p className="text-gray-600">Saturday: 9:00 AM - 2:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Send Us a Message</h3>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
