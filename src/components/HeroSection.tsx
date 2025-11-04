import Link from 'next/link';
import Image from 'next/image';

export default function HeroSection() {
  return (
    <section className="relative md:h-[90vh] h-auto pt-20 pb-16 mt-16 bg-gradient-to-r from-neutral-950 to-neutral-800 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image src="/background-hoodie.png" alt="Fashion collection background" fill className="object-cover opacity-60" priority quality={100} />
      </div>
      <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-full flex flex-col justify-center">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Elevate Your Style
              <span className="block text-2xl md:text-3xl font-normal mt-2 text-gray-300">Discover the Latest Collection</span>
            </h1>
            <p className="text-lg text-gray-300 mb-8 max-w-lg">Explore our curated selection of premium fashion pieces designed for those who appreciate quality and style.</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/collections" className="inline-flex items-center px-6 sm:px-8 py-3 text-base font-medium text-black bg-white rounded-full hover:bg-gray-100 transition-colors duration-200">Shop Collection</Link>
              <Link href="/new-arrivals" className="inline-flex items-center px-6 sm:px-8 py-3 text-base font-medium text-white border-2 border-white rounded-full hover:bg-white/10 transition-colors duration-200">New Arrivals</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}