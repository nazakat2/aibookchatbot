import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-100 py-6">
      <div className="container mx-auto px-4">
        <nav className="flex items-center justify-center gap-8">
          <Link 
            to="/about" 
            className="text-gray-600 hover:text-gray-900 transition-colors text-sm font-medium"
          >
            About
          </Link>
          <Link 
            to="/privacy" 
            className="text-gray-600 hover:text-gray-900 transition-colors text-sm font-medium"
          >
            Privacy
          </Link>
          <Link 
            to="/terms" 
            className="text-gray-600 hover:text-gray-900 transition-colors text-sm font-medium"
          >
            Terms
          </Link>
          <Link 
            to="/contact" 
            className="text-gray-600 hover:text-gray-900 transition-colors text-sm font-medium"
          >
            Contact
          </Link>
        </nav>
      </div>
    </footer>
  );
}
