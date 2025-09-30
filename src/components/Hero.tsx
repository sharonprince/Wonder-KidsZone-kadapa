// import React from 'react';
// import { Button } from './ui/button';
// import { Star, MapPin, Clock } from 'lucide-react';
// import heroImage from '@/assets/wonder-kids-hero.jpg';

// const Hero = () => {
//   const scrollToSection = (sectionId: string) => {
//     const element = document.getElementById(sectionId);
//     if (element) {
//       element.scrollIntoView({ behavior: 'smooth' });
//     }
//   };

//   return (
//     <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
//       {/* Background with Gradient Overlay */}
//       <div className="absolute inset-0">
//         <img 
//           src={heroImage} 
//           alt="Wonder Kids Playzone Kadapa - Modern Kids Play Area"
//           className="w-full h-full object-cover"
//         />
//         <div className="absolute inset-0 gradient-coral opacity-80"></div>
//         <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent"></div>
//       </div>

//       {/* Decorative Elements */}
//       <div className="absolute top-20 right-10 w-20 h-20 gradient-sunshine rounded-full opacity-20 animate-float"></div>
//       <div className="absolute bottom-20 left-10 w-32 h-32 gradient-ocean rounded-full opacity-15 animate-bounce-soft"></div>
//       <div className="absolute top-1/2 right-1/4 w-16 h-16 gradient-nature rounded-full opacity-25 animate-wiggle"></div>

//       {/* Content */}
//       <div className="relative z-10 container mx-auto px-4 py-20">
//         <div className="max-w-2xl">
//           {/* Badge */}
//           <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
//             <MapPin className="w-4 h-4 text-white" />
//             <span className="text-white text-sm font-medium">Kadapa's Favorite Destination</span>
//           </div>

//           {/* Main Heading */}
//           <h1 className="text-4xl lg:text-6xl font-playful text-white mb-6 leading-tight">
//             Wonder Kids
//             <br />
//             <span className="gradient-text bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
//               Playzone
//             </span>
//           </h1>

//           {/* Subtitle */}
//           <p className="text-lg lg:text-xl text-white/90 mb-8 leading-relaxed">
//             Kadapa's Ultimate Destination for Kids Play, Birthday Parties, 
//             Learning Workshops & Family Dining! Adventures await in every corner.
//           </p>

//           {/* Features */}
//           <div className="flex flex-wrap gap-4 mb-8">
//             {[
//               'Safe Play Areas',
//               'Birthday Celebrations',
//               'Educational Workshops',
//               'Family Restaurant'
//             ].map((feature) => (
//               <div key={feature} className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
//                 <Star className="w-4 h-4 text-yellow-300" />
//                 <span className="text-white text-sm">{feature}</span>
//               </div>
//             ))}
//           </div>

//           {/* CTA Buttons */}
//           <div className="flex flex-col sm:flex-row gap-4">
//             <Button variant="hero" size="lg" className="text-lg" onClick={() => scrollToSection('activities')}>
//               Book Your Visit
//             </Button>
//             <Button variant="outline" size="lg" className="text-lg border-white text-white hover:bg-white hover:text-primary" onClick={() => scrollToSection('activities')}>
//               Explore Activities
//             </Button>
//           </div>

//           {/* Quick Info */}
//           <div className="mt-8 flex flex-wrap gap-6 text-white/80">
//             <div className="flex items-center space-x-2">
//               <Clock className="w-4 h-4" />
//               <span className="text-sm">Daily 10 AM - 9 PM</span>
//             </div>
//             <div className="flex items-center space-x-2">
//               <Star className="w-4 h-4 text-yellow-300" />
//               <span className="text-sm">4.8/5 Rating</span>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Scroll Indicator */}
//       <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
//         <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
//           <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Hero;

import React from 'react';
import { Button } from './ui/button';
import { Star, MapPin, Clock } from 'lucide-react';
import heroImage from '@/assets/wonder-kids-hero.jpg';

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background with Lighter Overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="Wonder Kids Playzone Kadapa - Modern Kids Play Area"
          className="w-full h-full object-cover"
        />
        {/* Reduced opacity for better image visibility */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/40 via-purple-500/20 to-orange-400/30"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent"></div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-20 h-20 bg-yellow-300 rounded-full opacity-30 animate-float"></div>
      <div className="absolute bottom-20 left-10 w-32 h-32 bg-blue-300 rounded-full opacity-20 animate-bounce-soft"></div>
      <div className="absolute top-1/2 right-1/4 w-16 h-16 bg-green-300 rounded-full opacity-25 animate-wiggle"></div>

      {/* Floating shapes */}
      <div className="absolute top-40 left-20 w-12 h-12 bg-pink-300 rounded-full opacity-20 animate-float-slow"></div>
      <div className="absolute bottom-40 right-20 w-24 h-24 bg-purple-300 rounded-full opacity-15 animate-pulse"></div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-white/30 backdrop-blur-md rounded-full px-4 py-2 mb-6 border border-white/20">
            <MapPin className="w-4 h-4 text-white" />
            <span className="text-white text-sm font-semibold">Kadapa's Favorite Destination</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl lg:text-6xl font-playful text-white mb-6 leading-tight drop-shadow-lg">
            Wonder Kids
            <br />
            <span className="text-transparent bg-gradient-to-r from-yellow-300 via-orange-300 to-pink-300 bg-clip-text drop-shadow-md">
              Playzone
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg lg:text-xl text-white/95 mb-8 leading-relaxed font-medium drop-shadow-md">
            Kadapa's Ultimate Destination for Kids Play, Birthday Parties, 
            Learning Workshops & Family Dining! Adventures await in every corner.
          </p>

          {/* Features */}
          <div className="flex flex-wrap gap-4 mb-8">
            {[
              'Safe Play Areas',
              'Birthday Celebrations',
              'Educational Workshops',
              'Family Restaurant'
            ].map((feature) => (
              <div key={feature} className="flex items-center space-x-2 bg-white/20 backdrop-blur-md rounded-full px-4 py-2 border border-white/20">
                <Star className="w-4 h-4 text-yellow-300 fill-current" />
                <span className="text-white text-sm font-medium">{feature}</span>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              variant="hero" 
              size="lg" 
              className="text-lg bg-gradient-to-r from-yellow-400 to-orange-400 hover:from-yellow-500 hover:to-orange-500 text-white shadow-lg hover:shadow-xl transition-all duration-300"
              onClick={() => scrollToSection('activities')}
            >
              Book Your Visit
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="text-lg border-2 border-white text-white hover:bg-white hover:text-primary backdrop-blur-sm transition-all duration-300"
              onClick={() => scrollToSection('activities')}
            >
              Explore Activities
            </Button>
          </div>

          {/* Quick Info */}
          <div className="mt-8 flex flex-wrap gap-6 text-white/90">
            <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
              <Clock className="w-4 h-4" />
              <span className="text-sm font-medium">Daily 10 AM - 9 PM</span>
            </div>
            <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
              <Star className="w-4 h-4 text-yellow-300 fill-current" />
              <span className="text-sm font-medium">4.8/5 Rating</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/70 rounded-full flex justify-center backdrop-blur-sm">
          <div className="w-1 h-3 bg-white/90 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;