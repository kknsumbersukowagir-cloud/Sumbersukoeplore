function Header() {
  try {
    return (
      <header className="bg-white shadow-md sticky top-0 z-50" data-name="header" data-file="components/Header.js">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <img 
                src="https://app.trickle.so/storage/public/images/usr_11a59fb820000001/6c69170c-2369-4f4b-bba5-150fa1c24005.png" 
                alt="Logo" 
                className="w-10 h-10 object-contain"
              />
              <h1 className="text-2xl font-bold text-[var(--secondary-green)]">SumbersukoExplore</h1>
            </div>
            
            <nav className="hidden md:flex space-x-8">
              <a href="#home" className="text-[var(--secondary-green)] hover:text-[var(--primary-green)] transition-colors">Home</a>
              <a href="#profile" className="text-[var(--secondary-green)] hover:text-[var(--primary-green)] transition-colors">Profile</a>
              <a href="#gallery" className="text-[var(--secondary-green)] hover:text-[var(--primary-green)] transition-colors">Gallery</a>
              <a href="#contact" className="text-[var(--secondary-green)] hover:text-[var(--primary-green)] transition-colors">Contact</a>
            </nav>
          </div>
        </div>
      </header>
    );
  } catch (error) {
    console.error('Header component error:', error);
    return null;
  }
}