export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Kawei Construction</h3>
            <p className="text-gray-400">Professional construction services</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="text-gray-400 space-y-2">
              <li><a href="#" className="hover:text-white">Residential</a></li>
              <li><a href="#" className="hover:text-white">Commercial</a></li>
              <li><a href="#" className="hover:text-white">Infrastructure</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="text-gray-400 space-y-2">
              <li><a href="#" className="hover:text-white">About Us</a></li>
              <li><a href="#" className="hover:text-white">Contact</a></li>
              <li><a href="#" className="hover:text-white">Blog</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <p className="text-gray-400">Email: info@kawei.com</p>
            <p className="text-gray-400">Phone: +1 (555) 123-4567</p>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Kawei Construction Services. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}