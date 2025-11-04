import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-neutral-950 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div>
            <h3 className="text-white font-bold text-lg mb-4">About ACME</h3>
            <p className="text-sm leading-relaxed">Creating premium fashion essentials for the modern individual. Quality, style, and sustainability in every piece.</p>
          </div>
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/new-arrivals" className="text-sm hover:text-white transition-colors">New Arrivals</Link></li>
              <li><Link href="/bestsellers" className="text-sm hover:text-white transition-colors">Bestsellers</Link></li>
              <li><Link href="/collections" className="text-sm hover:text-white transition-colors">Collections</Link></li>
              <li><Link href="/sale" className="text-sm hover:text-white transition-colors">Sale</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Help</h3>
            <ul className="space-y-2">
              <li><Link href="/shipping" className="text-sm hover:text-white transition-colors">Shipping Information</Link></li>
              <li><Link href="/returns" className="text-sm hover:text-white transition-colors">Returns & Exchanges</Link></li>
              <li><Link href="/size-guide" className="text-sm hover:text-white transition-colors">Size Guide</Link></li>
              <li><Link href="/contact" className="text-sm hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Newsletter</h3>
            <p className="text-sm mb-4">Subscribe to receive updates, access to exclusive deals, and more.</p>
            <form className="space-y-2">
              <input type="email" placeholder="Enter your email" className="w-full px-3 py-2 text-sm text-black placeholder-gray-400 bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-white"/>
              <button type="submit" className="w-full px-3 py-2 text-sm font-medium text-white bg-white/10 rounded-lg hover:bg-white/20 transition-colors">Subscribe</button>
            </form>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm">&copy; {new Date().getFullYear()} ACME. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/privacy" className="text-sm hover:text-white transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="text-sm hover:text-white transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}