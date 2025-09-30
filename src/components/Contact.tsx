import { Button } from '@/components/ui/button';
import { MapPin, Phone, Clock, Mail, Car, Users } from 'lucide-react';

const Contact = () => {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Visit Us",
      info: "123 Fun Street, Kadapa Central",
      subInfo: "Kadapa, Andhra Pradesh - 516001",
      color: "text-rainbow-red"
    },
    {
      icon: Phone,
      title: "Call Us",
      info: "+91 95501 23456",
      subInfo: "+91 95501 78910",
      color: "text-rainbow-blue"
    },
    {
      icon: Clock,
      title: "Opening Hours",
      info: "Daily: 10:00 AM - 8:00 PM",
      subInfo: "Last entry at 7:30 PM",
      color: "text-rainbow-green"
    },
    {
      icon: Mail,
      title: "Email Us",
      info: "hello@wonderkidsplayzone.com",
      subInfo: "info@wonderkidsplayzone.com",
      color: "text-rainbow-purple"
    }
  ];

  const facilities = [
    {
      icon: Car,
      title: "Free Parking",
      description: "Ample parking space available"
    },
    {
      icon: Users,
      title: "Parent Seating",
      description: "Comfortable seating for parents"
    },
    {
      icon: "🍿",
      title: "Snack Bar",
      description: "Healthy snacks and refreshments"
    },
    {
      icon: "🧼",
      title: "Sanitized",
      description: "Regular cleaning and sanitization"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-playful gradient-text mb-4">
            Come Visit Us!
          </h2>
          <p className="text-xl text-muted-foreground font-fun max-w-3xl mx-auto">
            We're located in the heart of Kadapa and ready to welcome you and your family 
            for an unforgettable day of fun and adventure.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="grid gap-6">
              {contactInfo.map((contact, index) => (
                <div 
                  key={index}
                  className="flex items-start space-x-4 bg-card p-6 rounded-2xl shadow-playful hover-lift border border-border"
                >
                  <div className="w-12 h-12 gradient-fun rounded-full flex items-center justify-center shadow-playful flex-shrink-0">
                    <contact.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-fun font-bold text-foreground text-lg mb-1">
                      {contact.title}
                    </h3>
                    <p className="text-muted-foreground font-fun">
                      {contact.info}
                    </p>
                    <p className="text-sm text-muted-foreground font-fun">
                      {contact.subInfo}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Facilities */}
            <div className="bg-muted/30 rounded-3xl p-6">
              <h3 className="text-2xl font-playful gradient-text mb-6 text-center">
                Our Facilities
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {facilities.map((facility, index) => (
                  <div 
                    key={index}
                    className="text-center"
                  >
                    <div className="w-12 h-12 gradient-primary rounded-full flex items-center justify-center mx-auto mb-3 shadow-playful">
                      {typeof facility.icon === 'string' ? (
                        <span className="text-xl">{facility.icon}</span>
                      ) : (
                        <facility.icon className="w-6 h-6 text-white" />
                      )}
                    </div>
                    <h4 className="font-fun font-semibold text-foreground text-sm mb-1">
                      {facility.title}
                    </h4>
                    <p className="text-xs text-muted-foreground font-fun">
                      {facility.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="hero" className="flex-1">
                📞 Call Now
              </Button>
              <Button variant="playful" className="flex-1">
                📍 Get Directions
              </Button>
            </div>
          </div>

          {/* Map & Additional Info */}
          <div className="space-y-6">
            {/* Map Placeholder */}
            <div className="bg-muted/50 rounded-3xl h-80 flex items-center justify-center shadow-playful border border-border">
              <div className="text-center space-y-4">
                <MapPin className="w-16 h-16 text-primary mx-auto" />
                <h3 className="text-xl font-playful gradient-text">
                  Interactive Map
                </h3>
                <p className="text-muted-foreground font-fun max-w-md">
                  Wonder Kids Playzone is conveniently located in Kadapa Central, 
                  easily accessible by car or public transport.
                </p>
                <Button variant="fun">
                  View on Google Maps
                </Button>
              </div>
            </div>

            {/* Pricing & Packages */}
            <div className="bg-card rounded-3xl p-6 shadow-rainbow border border-border">
              <h3 className="text-2xl font-playful gradient-text mb-6 text-center">
                Entry & Packages
              </h3>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 bg-muted/30 rounded-xl">
                  <div>
                    <h4 className="font-fun font-semibold text-foreground">Regular Entry</h4>
                    <p className="text-sm text-muted-foreground font-fun">Per child (all day)</p>
                  </div>
                  <div className="text-2xl font-playful gradient-text">₹200</div>
                </div>
                
                <div className="flex justify-between items-center p-4 bg-muted/30 rounded-xl">
                  <div>
                    <h4 className="font-fun font-semibold text-foreground">Birthday Package</h4>
                    <p className="text-sm text-muted-foreground font-fun">Includes decorations & cake</p>
                  </div>
                  <div className="text-2xl font-playful gradient-text">₹2999</div>
                </div>
                
                <div className="flex justify-between items-center p-4 bg-muted/30 rounded-xl">
                  <div>
                    <h4 className="font-fun font-semibold text-foreground">Group Booking</h4>
                    <p className="text-sm text-muted-foreground font-fun">10+ children (special rate)</p>
                  </div>
                  <div className="text-2xl font-playful gradient-text">₹150</div>
                </div>
              </div>
              
              <div className="mt-6 p-4 bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl">
                <p className="text-center font-fun text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">👶 Free entry</span> for children under 1 year<br />
                  <span className="font-semibold text-foreground">👨‍👩‍👧‍👦 Adult supervision</span> included at no extra cost
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;