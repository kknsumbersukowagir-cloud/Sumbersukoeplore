function ImageGallery() {
  const locations = [
    {
      id: 1,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBtL95M_WCcjXWBzfgHlv4PJdIfi0eOJNZrg&s",
      title: "Alas Pakis",
      description: "Hutan pinus yang tenang di Desa Sumbersuko, rumah bagi pakis-pakis purba, aliran sungai jernih, dan wisata alam yang dikelola warga untuk menjaga alam dan budaya lokal.",
      coordinates: "https://maps.app.goo.gl/raR22wWHb14XsQDt6"
    },
    {
      id: 2,
      image: "https://res.cloudinary.com/matic-malang/image/upload/v1670899279/ty5wmjxkkm8hbh2qu1pr.jpg",
      title: "Pendopo Kembangkopi",
      description: "Ruang budaya yang hangat di Sumbersuko, tempat aroma kopi lokal berpadu dengan obrolan hangat, tradisi desa, dan pemandangan pedesaan yang damai di bawah pendopo bambu.",
      coordinates: "https://maps.app.goo.gl/xn5Dm34jRyeJzq2P7"
    },
    {
      id: 3,  
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTio8avgK5tJAxhfwz7ifkdzGMCY2jMEAfcsjlPk31uO0qVvN_saV-QFRHiVsJix8K28Fs&usqp=CAU",
      title: "Puncak Batu Tulis Gunung Kawi ꦥꦸꦚ꧀ꦕꦏ꧀ꦮꦠꦸꦠꦸꦭꦶꦱ꧀",
      description: "Puncak sakral di Gunung Kawi setinggi 2.868 mdpl, tempat legenda, prasasti batu tulis, dan keheningan alam bersatu dalam balutan kabut dan nuansa spiritual.",
      coordinates: "https://maps.app.goo.gl/RRUaTuR8BvK6fCmN6"
    },
    {
      id: 4,
      image: "https://res.cloudinary.com/matic-malang/image/upload/v1748334766/fef2tmcvqcjhc8kv3fjm.png",
      title: "Precet Forest Park",
      description: "Taman hutan pinus di Sumbersuko yang dipenuhi wahana seru, jalur ATV, dan udara sejuk, jadi tempat berkumpul keluarga, pecinta alam, dan petualang lokal.",
      coordinates: "https://maps.app.goo.gl/KBa2Do6x8zQZ64XZ7"
    },
    {
      id: 5,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_AWsO9IxmWtJ765cg7LxMOL-O59wAY0LhJkViS2w1VaYeXBYNdtFMHCvLcVPJm0r2OjM&usqp=CAU",
      title: "Merkusi Precet",
      description: "Spot wisata tersembunyi di Precet Sumbersuko, dikelilingi pohon merkusi yang menjulang, udara segar, dan suasana hening yang cocok untuk healing dan refleksi diri.",
      coordinates: "https://maps.app.goo.gl/S4NasWG2XmKZjqJj7"
    },
    {
      id: 6,
      image: "https://lh3.googleusercontent.com/gps-cs-s/AC9h4noIQwEt33Z-qZcas82BkzTWTcWdT-NUbzWxhkPIwzjYNVRitZkVHRKj1uOrrQzZgc0IKtnjHozxCtuWN_-M8r9L1ijhKBOWDMFgZ_0IetgE3V6QBrbhJ51tBQiK6qk30LLh3MuFBg=w408-h306-k-no",
      title: "Perhutani Precet Lereng Gunung Kawi",
      description: "Hutan tenang di Precet Sumbersuko yang dipayungi hutan pinus merkusi, menghadirkan udara sejuk, suara alam, dan suasana damai yang menenangkan hati",
      coordinates: "https://maps.app.goo.gl/5at5KswUQtkQtSnV8"
    },
      {
      id: 7,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUDyO2kDqpDYzDVeOI2dC3wego6w7jwQQ6dFajDu96C60PO3y0iJFcgrrkD54Kc9RAs-k&usqp=CAU",
      title: "Gunung Katu",
      description: "Bukit batu alami di Sumbersuko yang menyuguhkan formasi tebing unik, udara segar pegunungan, dan jalur pendakian pendek yang cocok untuk petualangan singkat dan foto alam",
      coordinates: "https://maps.app.goo.gl/WwahzX4S1jjyLQ1f8"
    },
      {
      id: 7,
      image: "https://ak-d.tripcdn.com/images/0HJ6212000i2vonzl4061_C_670_376_Q70.webp?proc=source%2ftrip&proc=source%2ftrip",
      title: "Coban Luk Songo",
      description: "Air terjun tersembunyi di hutan Sumbersuko, mengalir di antara tebing alami dan rimbunnya pepohonan, menghadirkan suasana tenang, sejuk, dan penuh kesegaran alam.",
      coordinates: "https://share.google/jKZRLnboGPT3NBiPg"
    },
    {
      id: 8,
      image: "https://static.promediateknologi.id/crop/85x143:769x356/0x0/webp/photo/p2/81/2025/06/12/5-3560999694.png",
      title: "Hutan Pinus Sumbersuko",
      description: "Hamparan hutan pinus alami di Desa Sumbersuko, tempat udara segar, cahaya matahari yang menembus pepohonan, dan ketenangan alam menyatu dalam suasana yang menenangkan.",
      coordinates: "https://maps.app.goo.gl/wPr1CJcLuLmeXFse7"
    },
  ];

  const handleImageClick = (coordinates) => {
    try {
      window.open(coordinates, '_blank');
    } catch (error) {
      console.error('Error opening Google Maps:', error);
    }
  };

  try {
    return (
      <section id="gallery" className="py-20 bg-gradient-to-b from-white to-[var(--light-green)]" data-name="image-gallery" data-file="components/ImageGallery.js">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[var(--secondary-green)] mb-4">
              Destinasi Unggulan
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
             Klik aja gambar yang kamu mau buat lihat lokasinya di Google Maps dan mulai rencanain petualangan ramah lingkunganmu.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {locations.map((location) => (
              <div 
                key={location.id} 
                className="card-green cursor-pointer"
                onClick={() => handleImageClick(location.coordinates)}
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={location.image} 
                    alt={location.title}
                    className="w-full h-64 object-cover transition-transform duration-300 hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-[var(--primary-green)] text-white p-2 rounded-full">
                    <div className="icon-map-pin text-lg"></div>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[var(--secondary-green)] mb-3">
                    {location.title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {location.description}
                  </p>
                  <div className="flex items-center text-[var(--primary-green)] font-semibold">
                    <div className="icon-external-link text-lg mr-2"></div>
                    <span>View on Google Maps</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('ImageGallery component error:', error);
    return null;
  }
}