export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold text-green-400 mb-4">Patti Bell</h3>
            <p className="text-gray-300">
              Empowering women through sustainable agriculture and livestock farming.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <div className="space-y-2 text-gray-300">
              <p>📍 Buwalura - Kiwawu Mityana Road</p>
              <p>Mityana, Uganda</p>
              <p>📞 0782325924</p>
              <p>📞 0702941284</p>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Our Programs</h4>
            <ul className="space-y-2 text-gray-300">
              <li>Sustainable Farming</li>
              <li>Cattle Grazing</li>
              <li>Poultry Farming</li>
              <li>Piggery</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Patti Bell. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
