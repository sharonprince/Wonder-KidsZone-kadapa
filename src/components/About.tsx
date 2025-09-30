import { Shield, Heart, Users, Award } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: Shield,
      title: "Safe & Secure",
      description: "All our play equipment is regularly sanitized and safety-checked to ensure your child's wellbeing.",
      color: "text-rainbow-blue"
    },
    {
      icon: Heart,
      title: "Age-Appropriate Fun",
      description: "Specially designed play areas for different age groups from toddlers to tweens.",
      color: "text-rainbow-pink"
    },
    {
      icon: Users,
      title: "Trained Staff",
      description: "Our friendly, trained staff are always ready to help and ensure everyone has a great time.",
      color: "text-rainbow-green"
    },
    {
      icon: Award,
      title: "Premium Experience",
      description: "Top-quality equipment and facilities that meet international safety standards.",
      color: "text-rainbow-purple"
    }
  ];

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-playful gradient-text mb-4">
            About Our Wonderland
          </h2>
          <p className="text-xl text-muted-foreground font-fun max-w-3xl mx-auto">
            Wonder Kids Playzone Kadapa is more than just a play area - it's a magical world where children's 
            imagination comes to life through safe, fun, and engaging activities.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <h3 className="text-3xl font-fun font-bold text-foreground">
              Creating Joyful Memories Since Day One
            </h3>
            <p className="text-lg text-muted-foreground font-fun leading-relaxed">
              Located in the heart of Kadapa, our playzone spans over 5,000 square feet of pure fun! 
              We've created different themed areas that cater to various interests and age groups, 
              ensuring every child finds their perfect adventure.
            </p>
            <p className="text-lg text-muted-foreground font-fun leading-relaxed">
              From our colorful ball pit to exciting slides, climbing frames to birthday party areas, 
              every corner is designed with safety, fun, and creativity in mind. We believe in providing 
              a space where children can play freely while parents can relax knowing their little ones 
              are in safe hands.
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-6">
              <div className="text-center">
                <div className="text-3xl font-playful gradient-text">5000+</div>
                <div className="text-sm font-fun text-muted-foreground">Happy Kids</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-playful gradient-text">2+</div>
                <div className="text-sm font-fun text-muted-foreground">Years of Joy</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-playful gradient-text">100%</div>
                <div className="text-sm font-fun text-muted-foreground">Safe & Clean</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="bg-card p-6 rounded-2xl shadow-playful hover-lift border border-border"
              >
                <div className={`w-12 h-12 rounded-full gradient-fun flex items-center justify-center mb-4 shadow-playful`}>
                  <feature.icon className={`w-6 h-6 text-white`} />
                </div>
                <h4 className="text-lg font-fun font-bold text-foreground mb-2">
                  {feature.title}
                </h4>
                <p className="text-sm text-muted-foreground font-fun">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Mission Statement */}
        <div className="text-center bg-gradient-to-r from-primary/10 to-accent/10 rounded-3xl p-8 md:p-12">
          <h3 className="text-2xl md:text-3xl font-playful gradient-text mb-4">
            Our Mission
          </h3>
          <p className="text-lg text-muted-foreground font-fun max-w-2xl mx-auto">
            To create a safe, fun, and nurturing environment where children can explore, 
            play, learn, and make lasting memories with their families and friends.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;