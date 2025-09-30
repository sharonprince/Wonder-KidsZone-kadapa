import { useState } from 'react';
import ballpitImage from '@/assets/activity-ballpit.jpg';
import slidesImage from '@/assets/activity-slides.jpg';
import partyImage from '@/assets/activity-party.jpg';
import heroImage from '@/assets/hero-playground.jpg';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const galleryImages = [
    {
      src: heroImage,
      alt: "Main playground area with colorful equipment",
      title: "Main Playground"
    },
    {
      src: ballpitImage,
      alt: "Children playing in colorful ball pit",
      title: "Ball Pit Fun"
    },
    {
      src: slidesImage,
      alt: "Adventure slides and climbing equipment",
      title: "Adventure Zone"
    },
    {
      src: partyImage,
      alt: "Birthday party celebration area",
      title: "Party Area"
    },
    // Duplicate for demo purposes
    {
      src: heroImage,
      alt: "Kids enjoying playground activities",
      title: "Happy Playtime"
    },
    {
      src: ballpitImage,
      alt: "Safe play environment for toddlers",
      title: "Toddler Zone"
    }
  ];

  return (
    <section id="gallery" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-playful gradient-text mb-4">
            Gallery of Joy
          </h2>
          <p className="text-xl text-muted-foreground font-fun max-w-3xl mx-auto">
            Take a peek into the wonderful world of Wonder Kids Playzone and see the 
            smiles, laughter, and joy that fill our space every day.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {galleryImages.map((image, index) => (
            <div 
              key={index}
              className="relative group cursor-pointer hover-lift"
              onClick={() => setSelectedImage(image.src)}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-playful">
                <img 
                  src={image.src} 
                  alt={image.alt}
                  className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h3 className="font-fun font-bold text-lg">{image.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>

        Testimonials
        <div className="bg-card rounded-3xl p-8 md:p-12 shadow-rainbow">
          <h3 className="text-3xl font-playful gradient-text text-center mb-8">
            What Parents Say
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-muted/30 p-6 rounded-2xl">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-rainbow-yellow text-xl">⭐</span>
                ))}
              </div>
              <p className="text-muted-foreground font-fun mb-4">
                "It's really happy place to children to play, they maintain very hygienic and clean, especially in this wonder kidz they maintaining a washroom too so peacefully we enjoyed 1hr without any problem with my 2 children"
              </p>
              <div className="font-fun font-semibold text-foreground">
                - Vijay Bhaskar
              </div>
            </div>
            
            <div className="bg-muted/30 p-6 rounded-2xl">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-rainbow-yellow text-xl">⭐</span>
                ))}
              </div>
              <p className="text-muted-foreground font-fun mb-4">
                "It's a very joyful place for kids and as well as adults .Best ever place forthe first time in kadapa for kids to play indoor with all safety measurements in this hot summers .They are maintaining the place very clean and hygiene ,and coming to the staff very very friendly .Thank you"
              </p>
              <div className="font-fun font-semibold text-foreground">
                - PALLAVI MOOLI
              </div>
            </div>
            
            <div className="bg-muted/30 p-6 rounded-2xl">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-rainbow-yellow text-xl">⭐</span>
                ))}
              </div>
              <p className="text-muted-foreground font-fun mb-4">
                "Wonderkidz is a very nice place to play for kids and they provide archade games to adults like car, catching sticks, frog jump and cartoon car for 1 to 3 yrs kids, and provides magical offers to sibilings.it's very spacious, maintains very clean and hygienic. They also maintain safety to children provides mats on floor to reduce risk to children and also maintaining a first aid kit too. My 2 children enjoyed a lot with soft games and arcade games atlast we closed with chilled ice creams"
              </p>
              <div className="font-fun font-semibold text-foreground">
                - Srilatha Pola
              </div>
            </div>

             <div className="bg-muted/30 p-6 rounded-2xl">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-rainbow-yellow text-xl">⭐</span>
                ))}
              </div>
              <p className="text-muted-foreground font-fun mb-4">
                "పిల్లలకు చాలా ఆనందకరమైన ప్రదేశం,మరియు పిల్లలందరూ ఇష్టపడే ప్రదేశం.
                మీ పిల్లలను తప్పకుండా ఇక్కడికి తీసుకెళ్ళండి."
               </p>
              <div className="font-fun font-semibold text-foreground">
                - Thummala Naresh
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl w-full">
            <img 
              src={selectedImage} 
              alt="Gallery image"
              className="w-full h-auto rounded-2xl shadow-2xl"
            />
            <button 
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 text-white bg-black/50 rounded-full w-10 h-10 flex items-center justify-center hover:bg-black/70 transition-colors"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;