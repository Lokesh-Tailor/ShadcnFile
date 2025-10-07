import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";

function Footer() {
  return (
    <>
    <footer className="relative bg-black text-white py-8 mt-10">
      {/* Recipe Search Section */}
      <div className="relative flex items-center justify-center p-4">
        <div className="relative w-full max-w-md p-6 b shadow-lg rounded-lg border border-gray-300">
          <h2 className="text-2xl font-bold mb-4 text-center">Find More Recipes</h2>

          <div className="flex items-center space-x-4">
            {/* Input Field */}
            <Input
              className="relative w-full p-3 border border-gray-300 rounded-lg text-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
              placeholder="I'm craving..."
            />

            {/* Search Button */}
            <Button className="relative bg-yellow-500 text-white py-2 px-4 rounded-lg text-lg hover:bg-yellow-600">
              Search
            </Button>
          </div>
        </div>
      </div>

      {/* Footer Section */}
      
        <div className="container mx-auto px-4 relative">
          
          {/* Social Media Icons */}
          <div className="flex justify-center space-x-6 mb-6 relative">
            <a href="#" className="text-gray-400 hover:text-white">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="#" className="text-gray-400 hover:text-white">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="#" className="text-gray-400 hover:text-white">
              <i className="fab fa-pinterest-p"></i>
            </a>
            <a href="#" className="text-gray-400 hover:text-white">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="#" className="text-gray-400 hover:text-white">
              <i className="fab fa-youtube"></i>
            </a>
          </div>

          {/* Footer Navigation */}
          <div className="flex justify-center space-x-6 mb-6 relative">
            <a href="#" className="text-sm text-gray-400 hover:text-white">All Categories</a>
            <a href="#" className="text-sm text-gray-400 hover:text-white">Site Map</a>
            <a href="#" className="text-sm text-gray-400 hover:text-white">About Us</a>
            <a href="#" className="text-sm text-gray-400 hover:text-white">Help</a>
          </div>

          {/* Back to Top Button */}
          <div className="flex justify-center mb-6 relative">
            <Button className="bg-transparent text-sm text-gray-400 hover:text-white">
              Back to Top
            </Button>
          </div>

          {/* Footer Legal Information */}
          <div className="flex flex-wrap justify-center space-x-4 text-xs text-gray-400 relative text-center">
            <span>© 2025 Warner Bros. Discovery, Inc. All rights reserved.</span>
            <span>|</span>
            <a href="#" className="hover:text-white">Advertise</a>
            <a href="#" className="hover:text-white">AdChoices</a>
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Visitor Agreement</a>
            <a href="#" className="hover:text-white">California Privacy Policy</a>
            <a href="#" className="hover:text-white">Do Not Sell or Share My Personal Information</a>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;


