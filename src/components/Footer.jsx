const Footer = () => {
    return (
      <footer className="bg-gray-800 text-white p-6">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between">
            <div className="mb-6 md:mb-0">
              <h3 className="text-xl font-bold mb-2">HobbyConnect</h3>
              <p className="text-gray-400">Connect, Share, Create with fellow hobbyists</p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
              <div>
                <h4 className="font-semibold mb-2">Explore</h4>
                <ul className="space-y-1">
                  <li><a href="#" className="text-gray-400 hover:text-white">Forums</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-white">Blogs</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-white">Tutorials</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-white">Events</a></li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold mb-2">Info</h4>
                <ul className="space-y-1">
                  <li><a href="#" className="text-gray-400 hover:text-white">About Us</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-white">Privacy Policy</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-white">Terms of Service</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-white">Contact</a></li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold mb-2">Connect</h4>
                <ul className="space-y-1">
                  <li><a href="#" className="text-gray-400 hover:text-white">Facebook</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-white">Twitter</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-white">Instagram</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-white">Discord</a></li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="mt-8 pt-4 border-t border-gray-700 text-center text-gray-400">
            <p>&copy; 2025 HobbyConnect. All rights reserved.</p>
          </div>
        </div>
      </footer>
    );
  };
  
  export default Footer;