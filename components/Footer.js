function Footer() {
  try {
    return (
      <footer id="contact" className="bg-[var(--secondary-green)] text-white py-16" data-name="footer" data-file="components/Footer.js">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <img 
                  src="https://app.trickle.so/storage/public/images/usr_11a59fb820000001/6c69170c-2369-4f4b-bba5-150fa1c24005.png" 
                  alt="Logo" 
                  className="w-10 h-10 object-contain"
                />
                <h3 className="text-2xl font-bold">EcoExplore</h3>
              </div>
              <p className="text-gray-300 mb-6">
                Yuk, jelajahi keindahan alam dunia sambil bareng-bareng menjaga kelestariannya dan mendukung pariwisata yang ramah lingkungan!
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-300 hover:text-[var(--accent-green)] transition-colors">
                  <div className="icon-facebook text-xl"></div>
                </a>
                <a href="#" className="text-gray-300 hover:text-[var(--accent-green)] transition-colors">
                  <div className="icon-twitter text-xl"></div>
                </a>
                <a href="#" className="text-gray-300 hover:text-[var(--accent-green)] transition-colors">
                  <div className="icon-instagram text-xl"></div>
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Akses Cepat</h4>
              <ul className="space-y-2">
                <li><a href="#home" className="text-gray-300 hover:text-[var(--accent-green)] transition-colors">Home</a></li>
                <li><a href="#profile" className="text-gray-300 hover:text-[var(--accent-green)] transition-colors">Village Profile</a></li>
                <li><a href="#gallery" className="text-gray-300 hover:text-[var(--accent-green)] transition-colors">Gallery</a></li>
                <li><a href="#contact" className="text-gray-300 hover:text-[var(--accent-green)] transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
              <div className="space-y-2 text-gray-300">
                <div className="flex items-center space-x-2">
                  <div className="icon-mail text-lg"></div>
                  <span>kknsumbersukowagir@gmail.com</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="icon-phone text-lg"></div>
                  <span>+62 82244938356</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="icon-map-pin text-lg"></div>
                  <span>Sumbersuko Kecamatan Wagir </span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Newsletter</h4>
              <p className="text-gray-300 mb-4">Subscribe to get updates on new destinations</p>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Enter your email"
                  className="flex-1 px-3 py-2 rounded-l-lg text-gray-900"
                />
                <button className="bg-[var(--primary-green)] px-4 py-2 rounded-r-lg hover:bg-[var(--accent-green)] transition-colors">
                  <div className="icon-send text-lg"></div>
                </button>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-600 mt-12 pt-8 text-center">
            <p className="text-gray-300">
              © | Built with KKN Sumbersuko Unikama 2025
            </p>
          </div>
        </div>
      </footer>
    );
  } catch (error) {
    console.error('Footer component error:', error);
    return null;
  }
}
