import { Button } from '@/components/ui/button';
import ballpitImage from '@/assets/activity-ballpit.jpg';
import slidesImage from '@/assets/activity-slides.jpg';
import partyImage from '@/assets/activity-party.jpg';
import workshopImage from '@/assets/workshops.jpg';
import restaurantImage from '@/assets/restaurant.jpg'; 

const Activities = () => {
  const activities = [
    {
      title: "Colorful Ball Pit",
      description: "Dive into thousands of soft, colorful balls in our giant ball pit area. Perfect for toddlers and young children to explore safely.",
      //image: '/api/placeholder/600/400',
      Image: ballpitImage,
      features: ['Ball Pit Zone', 'Climbing Structures', 'Slides & Tunnels', 'Soft Play Area'],
      ageGroup: '2-12 years',
      duration: 'Unlimited',
      gradient: 'gradient-coral'
    },
    {
      title: 'Birthday Party Hall',
      subtitle: 'Make memories with magical celebrations!',
      description: 'Dedicated party spaces with decorations, entertainment, and customized packages for unforgettable birthday celebrations.',
     // image: '/api/placeholder/600/400',
       Image: partyImage,
      features: ['Themed Decorations', 'Party Hosting', 'Cake & Snacks', 'Photography'],
      ageGroup: 'All ages',
      duration: '3-4 hours',
      gradient: 'gradient-nature'
    },
    {
      title: 'Learning Workshops',
      subtitle: 'Hands-on fun and skill-building sessions.',
      description: 'Educational and creative workshops including art, craft, cooking, and STEM activities guided by experienced instructors.',
      //image: '/api/placeholder/600/400',
      Image: workshopImage,
      features: ['Art & Craft', 'Cooking Classes', 'STEM Activities', 'Story Time'],
      ageGroup: '4-14 years',
      duration: '1-2 hours',
      gradient: 'gradient-ocean'
    },
    {
      title: 'Family Restaurant',
      subtitle: 'Delicious meals crafted for all ages.',
      description: 'Kid-friendly menu with healthy options, family dining spaces, and special meals designed to satisfy both kids and adults.',
     // image: '/api/placeholder/600/400',
      Image: restaurantImage,
      features: ['Kids Menu', 'Healthy Options', 'Family Seating', 'Quick Service'],
      ageGroup: 'All ages',
      duration: 'Flexible',
      gradient: 'gradient-sunshine'
    }
  ];

  const additionalActivities = [
    {
      icon: "🏰",
      title: "Soft Play Castle",
      description: "Foam castle with tunnels and obstacles"
    },
    {
      icon: "🎨",
      title: "Creative Corner",
      description: "Arts and crafts activities for little artists"
    },
    {
      icon: "🎵",
      title: "Music & Dance",
      description: "Interactive music sessions and dance floor"
    },
    {
      icon: "🧩",
      title: "Puzzle Zone",
      description: "Educational puzzles and brain games"
    },
    {
      icon: "🏃‍♂️",
      title: "Active Games",
      description: "Running, jumping and movement activities"
    },
    {
      icon: "📚",
      title: "Story Time",
      description: "Interactive storytelling sessions"
    }
  ];

  return (
    <section id="activities" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-playful gradient-text mb-4">
            Amazing Activities
          </h2>
          <p className="text-xl text-muted-foreground font-fun max-w-3xl mx-auto">
            Discover endless fun with our wide range of activities designed to entertain, 
            educate, and inspire children of all ages.
          </p>
        </div>

        {/* Main Activities */}
        <div className="space-y-16 mb-20">
          {activities.map((activity, index) => (
            <div 
              key={index}
              className={`grid lg:grid-cols-2 gap-8 items-center ${
                index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
              }`}
            >
              <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                <div className="relative rounded-3xl overflow-hidden shadow-rainbow hover-lift">
                  <img 
                    src={activity.Image} 
                    alt={activity.title}
                    className="w-full h-[400px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                </div>
              </div>
              
              <div className={`space-y-6 ${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                <div>
                  <h3 className="text-3xl font-playful gradient-text mb-4">
                    {activity.title}
                  </h3>
                  <p className="text-lg text-muted-foreground font-fun leading-relaxed">
                    {activity.description}
                  </p>
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  {activity.features.map((feature, featureIndex) => (
                    <div 
                      key={featureIndex}
                      className="flex items-center space-x-2 bg-muted/50 rounded-lg p-3"
                    >
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="font-fun text-sm text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
                
                {/* <Button variant="fun" className="mt-6">
                  Learn More
                </Button> */}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Activities Grid */}
        <div className="bg-muted/30 rounded-3xl p-8 md:p-12">
          <h3 className="text-3xl font-playful gradient-text text-center mb-8">
            More Fun Activities
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {additionalActivities.map((activity, index) => (
              <div 
                key={index}
                className="bg-card p-6 rounded-2xl shadow-playful hover-lift border border-border text-center"
              >
                <div className="text-4xl mb-4">{activity.icon}</div>
                <h4 className="text-lg font-fun font-bold text-foreground mb-2">
                  {activity.title}
                </h4>
                <p className="text-sm text-muted-foreground font-fun">
                  {activity.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Age Groups */}
        <div className="mt-20 text-center">
          <h3 className="text-3xl font-playful gradient-text mb-8">
            Perfect for Every Age
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-card p-6 rounded-2xl shadow-playful hover-lift border border-border">
              <div className="text-4xl mb-4">👶</div>
              <h4 className="text-xl font-fun font-bold text-foreground mb-2">
                Toddlers (1-3 years)
              </h4>
              <p className="text-muted-foreground font-fun text-sm">
                Soft play areas, sensory activities, and gentle exploration zones
              </p>
            </div>
            <div className="bg-card p-6 rounded-2xl shadow-playful hover-lift border border-border">
              <div className="text-4xl mb-4">🧒</div>
              <h4 className="text-xl font-fun font-bold text-foreground mb-2">
                Kids (4-8 years)
              </h4>
              <p className="text-muted-foreground font-fun text-sm">
                Adventure slides, ball pits, climbing frames, and interactive games
              </p>
            </div>
            <div className="bg-card p-6 rounded-2xl shadow-playful hover-lift border border-border">
              <div className="text-4xl mb-4">👦</div>
              <h4 className="text-xl font-fun font-bold text-foreground mb-2">
                Tweens (9-12 years)
              </h4>
              <p className="text-muted-foreground font-fun text-sm">
                Challenging obstacles, team games, and skill-building activities
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Activities;