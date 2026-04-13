
import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { 
  Truck, 
  Recycle, 
  MapPin, 
  Phone, 
  Calendar, 
  Check,
  MessageSquare
} from 'lucide-react';
import Navbar from '@/components/Navbar';

const Index = () => {
  // Simulate image loading
  const imageRefs = useRef<(HTMLImageElement | null)[]>([]);

  useEffect(() => {
    imageRefs.current.forEach(img => {
      if (img) {
        img.classList.add('img-loading');
        img.onload = () => {
          img.classList.remove('img-loading');
          img.classList.add('img-loaded');
        };
      }
    });
  }, []);

  return (
    <div className="page-transition-wrapper page-enter overflow-hidden">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-44 md:pb-32 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center">
            <div className="lg:w-1/2 lg:pr-12 mb-12 lg:mb-0">
              <div className="inline-block mb-4 px-3 py-1 rounded-full bg-eco-100 text-eco-800 text-xs font-medium">
                Simplifying scrap collection
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Connecting <span className="text-eco-600">waste</span> with responsible <span className="text-eco-600">recyclers</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8 max-w-lg">
                Schedule a pickup for your recyclable waste and we'll connect you with verified collectors in your area.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="bg-eco-600 hover:bg-eco-700">
                  <Link to="/schedule">Schedule a Pickup</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-eco-600 text-eco-700">
                  <Link to="/dashboard">Collector Login</Link>
                </Button>
              </div>
            </div>
            <div className="lg:w-1/2 relative">
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <img 
                  ref={el => imageRefs.current[0] = el}
                  src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80" 
                  alt="Waste collection" 
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 glass-card rounded-xl p-4 shadow-lg animate-fade-up hidden md:block">
                <div className="flex items-center gap-3">
                  <div className="bg-eco-100 rounded-full p-2">
                    <Recycle className="h-6 w-6 text-eco-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Over 1,000 tons</p>
                    <p className="text-xs text-muted-foreground">Waste recycled monthly</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20 bg-eco-50 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our platform makes recycling simple, efficient, and rewarding for everyone involved.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="glass-card rounded-2xl p-8 flex flex-col items-center text-center animate-fade-up" style={{ animationDelay: '0.1s' }}>
              <div className="w-16 h-16 rounded-full bg-eco-100 flex items-center justify-center mb-6">
                <Calendar className="h-8 w-8 text-eco-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">Schedule a Pickup</h3>
              <p className="text-muted-foreground">
                Tell us what you have, where you are, and when you'd like your recyclables collected.
              </p>
            </div>
            
            {/* Step 2 */}
            <div className="glass-card rounded-2xl p-8 flex flex-col items-center text-center animate-fade-up" style={{ animationDelay: '0.2s' }}>
              <div className="w-16 h-16 rounded-full bg-eco-100 flex items-center justify-center mb-6">
                <Truck className="h-8 w-8 text-eco-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">Collector Accepts</h3>
              <p className="text-muted-foreground">
                A verified collector in your area will accept your request and arrange the pickup.
              </p>
            </div>
            
            {/* Step 3 */}
            <div className="glass-card rounded-2xl p-8 flex flex-col items-center text-center animate-fade-up" style={{ animationDelay: '0.3s' }}>
              <div className="w-16 h-16 rounded-full bg-eco-100 flex items-center justify-center mb-6">
                <Recycle className="h-8 w-8 text-eco-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">Waste Gets Recycled</h3>
              <p className="text-muted-foreground">
                Your waste is properly sorted and sent to appropriate recycling facilities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center">
            <div className="lg:w-1/2 mb-12 lg:mb-0 lg:pr-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Benefits of using Eco-Raddi
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Our platform offers numerous advantages for both waste generators and collectors, creating a sustainable ecosystem.
              </p>
              
              <ul className="space-y-4">
                {[
                  { icon: Check, text: "Convenient door-to-door pickup" },
                  { icon: Check, text: "Supports local waste collectors" },
                  { icon: Check, text: "Reduces landfill waste" },
                  { icon: Check, text: "Transparent recycling process" },
                  { icon: Check, text: "Simple scheduling interface" }
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <div className="rounded-full bg-eco-100 p-1 mr-3 mt-0.5">
                      <item.icon className="h-4 w-4 text-eco-600" />
                    </div>
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
              
              <Button asChild className="mt-8 bg-eco-600 hover:bg-eco-700">
                <Link to="/schedule">Get Started Now</Link>
              </Button>
            </div>
            
            <div className="lg:w-1/2 relative">
              <div className="rounded-2xl overflow-hidden">
                <img 
                  ref={el => imageRefs.current[1] = el}
                  src="https://images.unsplash.com/photo-1503596476-1c12a8ba09a9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80" 
                  alt="Recycling benefits" 
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-eco-600 px-6 md:px-10 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Make a Difference?
          </h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Join thousands of households and businesses making responsible choices for our planet.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            
            <Button asChild size="lg" className="bg-white text-eco-600 hover:bg-eco-50">
              <Link to="/schedule">Schedule a Pickup</Link>
            </Button>
            <Button asChild size="lg" className="bg-white text-eco-600 hover:bg-eco-50">
              <Link to="/dashboard">Become a Collector</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-eco-900 text-white px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between">
            <div className="mb-8 md:mb-0">
              <div className="text-2xl font-semibold mb-4 flex items-center">
                <span className="text-eco-300">Eco</span>
                <span>Raddi</span>
              </div>
              <p className="text-eco-100 max-w-xs">
                Connecting waste generators with collectors for a cleaner environment.
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
              <div>
                <h4 className="text-lg font-medium mb-4">Quick Links</h4>
                <ul className="space-y-2">
                  <li><Link to="/" className="text-eco-100 hover:text-white transition-colors">Home</Link></li>
                  <li><Link to="/schedule" className="text-eco-100 hover:text-white transition-colors">Schedule Pickup</Link></li>
                  <li><Link to="/dashboard" className="text-eco-100 hover:text-white transition-colors">Collector Dashboard</Link></li>
                </ul>
              </div>
              
              <div>
                <h4 className="text-lg font-medium mb-4">Contact</h4>
                <ul className="space-y-2">
                  <li className="flex items-center">
                    <Phone className="h-4 w-4 mr-2 text-eco-300" />
                    <span className="text-eco-100">+91 8767135154</span>
                  </li>
                  <li className="flex items-center">
                    <MessageSquare className="h-4 w-4 mr-2 text-eco-300" />
                    <span className="text-eco-100">narayannawale77@gmail.com</span>
                  </li>
                  <li className="flex items-center">
                    <MapPin className="h-4 w-4 mr-2 text-eco-300" />
                    <span className="text-eco-100">Pimpri Pune</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="border-t border-eco-800 mt-12 pt-6 text-center sm:flex sm:justify-between sm:text-left">
            <p className="text-eco-300 text-sm">
              © {new Date().getFullYear()} EcoRaddi. All rights reserved.
            </p>
            <div className="mt-4 sm:mt-0">
              <span className="text-eco-400 text-sm">
                Made with 💚 for a cleaner planet
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
