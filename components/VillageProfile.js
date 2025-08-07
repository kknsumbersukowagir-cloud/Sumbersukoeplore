function VillageProfile() {
  try {
    const villageStats = [
      { number: "6.912", label: "Populasi", icon: "users" },
      { number: "2.35", label: "Keluarga", icon: "users" },
      { number: "1.098", label: "Luas Wilayah", icon: "map" },
      { number: "3", label: "Tingkat Pendidikan ", icon: "building" }
    ];

    return (
      <section id="profile" className="py-20 bg-white" data-name="village-profile" data-file="components/VillageProfile.js">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[var(--secondary-green)] mb-4">
              Profil Desa
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Pelajari tentang komunitas desa kami yang indah, sejarahnya, budayanya, dan orang-orang yang menyebutnya sebagai rumah.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="bg-[var(--light-green)] p-8 rounded-2xl">
                <h3 className="text-2xl font-bold text-[var(--secondary-green)] mb-4">Tentang Desa Kami</h3>
                <p className="text-gray-600 mb-4">
                          Desa kami adalah perpaduan harmonis antara tradisi dan modernitas, yang terletak di tengah keindahan alam.
                          Dengan warisan budaya yang kaya dan ikatan komunitas yang kuat, kami tetap menjaga nilai-nilai tradisional
                          sembari mengadopsi pembangunan yang berkelanjutan.
                </p>
                <p className="text-gray-600">
                  Desa kami dikenal dengan praktik pertaniannya, kerajinan lokal, dan keramahan warganya.
                  Kami bangga dengan upaya pelestarian lingkungan serta inisiatif yang digerakkan oleh masyarakat.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {villageStats.map((stat, index) => (
                  <div key={index} className="card-green text-center p-6">
                    <div className={`w-12 h-12 rounded-md flex items-center justify-center bg-[var(--primary-green)] mb-4 mx-auto`}>
                      <div className={`icon-${stat.icon} text-xl text-white`}></div>
                    </div>
                    <div className="text-2xl font-bold text-[var(--secondary-green)] mb-2">{stat.number}</div>
                    <div className="text-gray-600">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="card-green overflow-hidden">
                <img 
                  src="https://superlive.id/storage/articles/679e149c-0ce8-40bb-a85c-34f7876e1d68.jpg" 
                  alt="Village Landscape" 
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h4 className="text-xl font-bold text-[var(--secondary-green)] mb-3">Profil Desa</h4>
                  <p className="text-gray-600">Pemandangan alam yang indah mengelilingi komunitas desa kami.</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="card-green p-6 text-center">
                  <div className="w-12 h-12 rounded-md flex items-center justify-center bg-[var(--accent-green)] mb-4 mx-auto">
                    <div className="icon-leaf text-xl text-white"></div>
                  </div>
                  <h4 className="font-bold text-[var(--secondary-green)] mb-2">Ramah Lingkungan</h4>
                  <p className="text-gray-600 text-sm">Praktik Berkelanjutan</p>
                </div>
                
                <div className="card-green p-6 text-center">
                  <div className="w-12 h-12 rounded-md flex items-center justify-center bg-[var(--accent-green)] mb-4 mx-auto">
                    <div className="icon-heart text-xl text-white"></div>
                  </div>
                  <h4 className="font-bold text-[var(--secondary-green)] mb-2">Komunitas</h4>
                  <p className="text-gray-600 text-sm">Ikatan yang Kuat</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('VillageProfile component error:', error);
    return null;
  }
}