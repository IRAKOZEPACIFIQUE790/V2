import { Link } from 'react-router-dom'
import { Facebook, Instagram, Twitter, Mail, MapPin, Phone } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="text-2xl font-playfair font-bold">Epicurean</h3>
            <p className="text-sm opacity-90">
              Experience culinary excellence at its finest. Fresh ingredients,
              expert preparation, and memorable dining moments.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:opacity-80 transition-opacity">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:opacity-80 transition-opacity">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="hover:opacity-80 transition-opacity">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/menu" className="hover:opacity-80 transition-opacity">
                  Our Menu
                </Link>
              </li>
              <li>
                <Link to="/" className="hover:opacity-80 transition-opacity">
                  Featured Dishes
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:opacity-80 transition-opacity">
                  Join Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                123 Gourmet Avenue, Food City
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                (555) 123-4567
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                info@epicurean.com
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Hours</h4>
            <ul className="space-y-2 text-sm">
              <li>Monday - Thursday: 11am - 10pm</li>
              <li>Friday - Saturday: 11am - 11pm</li>
              <li>Sunday: 10am - 9pm</li>
              <li className="mt-4 font-medium text-yellow-300">Brunch: Sat-Sun 10am-2pm</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/20 text-center text-sm opacity-80">
          <p>&copy; {new Date().getFullYear()} Epicurean Collection. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
