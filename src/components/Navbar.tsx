
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Menu, X, Package, UserPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {jwtDecode} from "jwt-decode";
import { useSelector } from "react-redux";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when changing routes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  const { token } = useSelector((state: any) => state.auth);
  const [role, setRole] = useState<string | null>(null);
  useEffect(() => {
    
    if (token) {
      const decodedToken: any = jwtDecode(token);
      setRole(decodedToken.role);
    }
  }, [token]);

  let navLinks = [];
  if(token === null){
    navLinks = [
      { title: 'Home', path: '/' }
    ]
  }
  else if(token && role === "ScrapCollector"){
    navLinks = [
      { title: 'Home', path: '/' },
      { title: 'Dashboard', path: '/dashboard' }
    ]
  }
  else if(token && role === "ScrapSeller"){
    navLinks = [
      { title: 'Home', path: '/' },
      { title: 'Schedule Pickup', path: '/schedule' },
      { title: 'My Orders', path: '/my-orders' }
    ]
  }

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 md:px-10 py-4',
        isScrolled
          ? 'bg-white/80 backdrop-blur-md shadow-sm'
          : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link 
          to="/" 
          className="flex items-center space-x-2 text-2xl font-semibold tracking-tight"
        >
          <span className="text-eco-600">Eco</span>
          <span className="text-foreground">Raddi</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                'text-sm font-medium hover:text-eco-600 transition-colors',
                location.pathname === link.path 
                  ? 'text-eco-600'
                  : 'text-foreground/80'
              )}
            >
              {link.title}
            </Link>
          ))}
          
          {token === null ? (
            <div className="flex space-x-4">
            <Button 
              variant="default" 
              className="bg-eco-600 hover:bg-eco-700"
              asChild
            >
              <Link to="/login">Login</Link>
            </Button>
            <Button 
              variant="default" 
              className="bg-eco-600 hover:bg-eco-700"
              asChild
            >
              <Link to="/signup">Create Account</Link>
            </Button>
          </div>
          ) :(
          
            <Button 
              variant="default" 
              className="bg-eco-600 hover:bg-eco-700"
              
              onClick={() => {
                localStorage.removeItem("token");
                window.location.reload(); 
              }}
            >
              Logout
            </Button>
          )}
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

















      {/* Mobile Navigation */}
      <div
        className={cn(
          'md:hidden fixed inset-0 bg-background pt-20 px-6 transition-transform duration-300 ease-in-out z-40',
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        <nav className="flex flex-col space-y-6">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                'text-lg font-medium py-2 border-b border-border',
                location.pathname === link.path 
                  ? 'text-eco-600'
                  : 'text-foreground/80'
              )}
            >
              {link.title}
            </Link>
          ))}
          
          {token === null ?
          (<div>
            <Button 
            variant="default" 
            className="bg-eco-600 hover:bg-eco-700 w-full"
            asChild
            >
              <Link to="/login">Login</Link>
            </Button>
            <div className='h-5'></div>
            <Button 
              variant="default" 
              className="bg-eco-600 hover:bg-eco-700 w-full"
              asChild
            >
              <Link to="/signup">Create Account</Link>
            </Button>
          </div>) : 
          (
            <Button 
              variant="default" 
              className="bg-eco-600 hover:bg-eco-700 w-full"
              
              onClick={() => {
                localStorage.removeItem("token");
                window.location.reload(); 
              }}
            >
              Logout
            </Button>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
