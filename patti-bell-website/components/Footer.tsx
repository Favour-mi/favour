export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-xl">PB</span>
                </div>
                <span className="text-xl font-bold">Patti Bell</span>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Empowering women through sustainable agriculture and building
                stronger communities in Uganda.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#home"
                    className="text-gray-400 hover:text-primary-400 transition-colors"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#about"
                    className="text-gray-400 hover:text-primary-400 transition-colors"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    className="text-gray-400 hover:text-primary-400 transition-colors"
                  >
                    Services
                  </a>
                </li>
                <li>
                  <a
                    href="#gallery"
                    className="text-gray-400 hover:text-primary-400 transition-colors"
                  >
                    Gallery
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    className="text-gray-400 hover:text-primary-400 transition-colors"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-4">Contact Us</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Buwalura-Kiwawu Mityana Road</li>
                <li>Uganda</li>
                <li>
                  <a
                    href="tel:+256782325924"
                    className="hover:text-primary-400 transition-colors"
                  >
                    +256 782 325 924
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+256702941284"
                    className="hover:text-primary-400 transition-colors"
                  >
                    +256 702 941 284
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:info@pattibell.org"
                    className="hover:text-primary-400 transition-colors"
                  >
                    info@pattibell.org
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>
              &copy; {currentYear} Patti Bell. All rights reserved. Empowering women
              through agriculture.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
