function Hero() {
  try {
    return (
      <section id="home" className="py-20 px-4" data-name="hero" data-file="components/Hero.js">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-[var(--secondary-green)] mb-6 text-shadow">
            Temukan Surga Alam di
            <span className="text-[var(--primary-green)]"> Sumbersuko</span>
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
           Jelajahi keindahan alam yang menakjubkan dan destinasi berkelanjutan di Desa Sumbersuko, Wagir. Klik gambar-gambar pilihan kami untuk langsung menavigasi ke lokasi-lokasi istimewa yang tersembunyi di tengah pesona alam Sumbersuko
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="btn-green flex items-center space-x-2">
              <div className="icon-map-pin text-lg"></div>
              <span>Start Exploring</span>
            </button>
            
            <button className="bg-transparent border-2 border-[var(--primary-green)] text-[var(--primary-green)] px-6 py-3 rounded-lg font-semibold hover:bg-[var(--primary-green)] hover:text-white transition-all duration-300">
              Learn More
            </button>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Hero component error:', error);
    return null;
  }
}