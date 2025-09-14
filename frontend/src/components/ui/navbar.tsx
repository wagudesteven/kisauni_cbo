import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  Calendar,
  FileText,
  HelpCircle,
  Menu,
  Phone,
  Users,
} from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const navigation = [
  { name: "Home", href: "/", icon: Users },
  { name: "Join Us", href: "/join", icon: Users },
  { name: "Constitution", href: "/constitution", icon: FileText },
  { name: "Support Hub", href: "/support", icon: HelpCircle },
  { name: "News & Events", href: "/news", icon: Calendar },
  { name: "Contact", href: "/contact", icon: Phone },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* ✅ Logo with text hidden on mobile */}
          <Link to="/" className="flex items-center space-x-2">
            <img
              src="/logo.jpg" 
              alt="Onagi Ma Kisauni Logo"
              className="h-10 w-auto object-contain"
            />
            <span className="hidden sm:inline font-bold text-xl text-foreground">
              Onagi Ma Kisauni And Friends CBO
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  location.pathname === item.href
                    ? "text-primary"
                    : "text-muted-foreground"
                }`}
              >
                {item.name}
              </Link>
            ))}
            <Button
              size="sm"
              className="bg-gradient-primary hover:opacity-90"
              asChild
            >
              <Link to="/biodata-portal">Biodata Portal</Link>
            </Button>
          </div>

          {/* Mobile Navigation */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <nav className="flex flex-col space-y-4 mt-6">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center space-x-3 text-sm font-medium transition-colors hover:text-primary px-3 py-2 rounded-md ${
                      location.pathname === item.href
                        ? "text-primary bg-primary/10"
                        : "text-muted-foreground"
                    }`}
                  >
                    <item.icon className="w-4 h-4" />
                    <span>{item.name}</span>
                  </Link>
                ))}
                <Button
                  className="mt-4 bg-gradient-primary hover:opacity-90"
                  asChild
                >
                  <Link to="/biodata-portal">Biodata Portal</Link>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
