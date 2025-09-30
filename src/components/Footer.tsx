import { Heart, MapPin, Phone, Mail, Clock } from 'lucide-react';

const Footer = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-card border-t shadow-playful">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-12 h-12 gradient-rainbow rounded-full flex items-center justify-center shadow-rainbow">
                <span className="text-2xl">🎠</span>
              </div>
              <div>
                <h3 className="text-xl font-playful gradient-text">Wonder Kids</h3>
                <p className="text-sm text-muted-foreground font-fun">Playzone Kadapa</p>
              </div>
            </div>
            <p className="text-muted-foreground font-fun text-sm leading-relaxed">
              Creating magical moments and joyful memories for children and families 
              in Kadapa through safe, fun, and engaging play experiences.
            </p>
            <div className="flex space-x-4">
              <div className="w-8 h-8 gradient-fun rounded-full flex items-center justify-center hover-lift cursor-pointer">
                <span className="text-white text-sm">📘</span>
              </div>
              <div className="w-8 h-8 gradient-primary rounded-full flex items-center justify-center hover-lift cursor-pointer">
                <span className="text-white text-sm">📷</span>
              </div>
              <div className="w-8 h-8 gradient-sunshine rounded-full flex items-center justify-center hover-lift cursor-pointer">
                <span className="text-white text-sm">🐦</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-fun font-bold text-foreground">Quick Links</h4>
            <nav className="space-y-2">
              <button 
                onClick={() => scrollToSection('home')}
                className="block text-muted-foreground hover:text-primary transition-colors font-fun text-sm"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('about')}
                className="block text-muted-foreground hover:text-primary transition-colors font-fun text-sm"
              >
                About Us
              </button>
              <button 
                onClick={() => scrollToSection('activities')}
                className="block text-muted-foreground hover:text-primary transition-colors font-fun text-sm"
              >
                Activities
              </button>
              <button 
                onClick={() => scrollToSection('gallery')}
                className="block text-muted-foreground hover:text-primary transition-colors font-fun text-sm"
              >
                Gallery
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="block text-muted-foreground hover:text-primary transition-colors font-fun text-sm"
              >
                Contact
              </button>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-fun font-bold text-foreground">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                <div className="text-sm text-muted-foreground font-fun">
                  123 Fun Street, Kadapa Central<br />
                  Kadapa, AP - 516001
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                <div className="text-sm text-muted-foreground font-fun">
                  +91 95501 23456
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                <div className="text-sm text-muted-foreground font-fun">
                  hello@wonderkidsplayzone.com
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                <div className="text-sm text-muted-foreground font-fun">
                  Daily: 10:00 AM - 8:00 PM<br />
                  Last entry at 7:30 PM
                </div>
              </div>
            </div>
          </div>

          {/* Activities */}
          <div className="space-y-4">
            <h4 className="text-lg font-fun font-bold text-foreground">Our Activities</h4>
            <div className="space-y-2">
              <div className="text-sm text-muted-foreground font-fun">🏰 Soft Play Castle</div>
              <div className="text-sm text-muted-foreground font-fun">🎈 Colorful Ball Pit</div>
              <div className="text-sm text-muted-foreground font-fun">🛝 Adventure Slides</div>
              <div className="text-sm text-muted-foreground font-fun">🎉 Birthday Parties</div>
              <div className="text-sm text-muted-foreground font-fun">🎨 Creative Corner</div>
              <div className="text-sm text-muted-foreground font-fun">🎵 Music & Dance</div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-muted-foreground font-fun text-center md:text-left">
              © 2024 Wonder Kids Playzone Kadapa. All rights reserved.
            </div>
            <div className="flex items-center space-x-1 text-sm text-muted-foreground font-fun">
              <span>Made with</span>
              <Heart className="w-4 h-4 text-rainbow-pink" />
              <span>for amazing kids & families</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;