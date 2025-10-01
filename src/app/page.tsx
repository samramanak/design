"use client";
import Image from "next/image";
import Link from "next/link";

export default function FitLife() {
  return (
    <main className="bg-gradient-to-b from-green-50 to-white text-gray-900">
      {/* Navbar */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <nav className="container mx-auto flex justify-between items-center p-5">
          <h1 className="text-2xl font-extrabold text-green-600 italic">💪 FitLife</h1>
          <ul className="flex gap-8 text-lg italic">
            <li><Link href="#home" className="hover:text-green-500">Home</Link></li>
            <li><Link href="#about" className="hover:text-green-500">About</Link></li>
            <li><Link href="#gallery" className="hover:text-green-500">Gallery</Link></li>
            <li><Link href="#contact" className="hover:text-green-500">Contact</Link></li>
          </ul>
        </nav>
      </header>

      {/* Hero Section (Banner) */}
      <section id="home" className="relative h-[75vh] flex items-center justify-center text-center text-white">
        <Image src="/fitness banner.jpg" alt="Fitness Banner" layout="fill" objectFit="cover" className="z-[-1] brightness-75" />
        <div className="bg-black/40 p-10 rounded-2xl max-w-3xl">
          <h2 className="text-5xl md:text-6xl font-extrabold italic mb-6">Train Hard, Stay Fit</h2>
          <p className="text-xl italic">Your journey to a healthier lifestyle starts here.</p>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="container mx-auto py-20 text-center">
        <h2 className="text-4xl font-bold italic text-green-600 mb-8">About Us</h2>
        <p className="text-lg italic text-gray-700 max-w-3xl mx-auto">
          FitLife is more than a gym – it’s a community dedicated to fitness and well-being.  
          From personal training to nutrition guidance, we provide everything you need to stay strong, healthy, and motivated.  
        </p>
      </section>

      {/* Gallery Section (3 Pictures) */}
      <section id="gallery" className="container mx-auto py-20">
        <h2 className="text-4xl font-bold italic text-green-600 text-center mb-12">Our Gallery</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition p-4 text-center">
            <Image src="/f1.jpg" alt="Workout 1" width={400} height={400} className="rounded-lg mx-auto" />
            <h3 className="mt-4 text-xl font-semibold italic">Strength Training</h3>
          </div>
          <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition p-4 text-center">
            <Image src="/f2.jpg" alt="Workout 2" width={400} height={400} className="rounded-lg mx-auto" />
            <h3 className="mt-4 text-xl font-semibold italic">Cardio Sessions</h3>
          </div>
          <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition p-4 text-center">
            <Image src="/f3.jpg" alt="Workout 3" width={400} height={400} className="rounded-lg mx-auto" />
            <h3 className="mt-4 text-xl font-semibold italic">Yoga & Flexibility</h3>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="container mx-auto py-20 text-center">
        <h2 className="text-4xl font-bold italic text-green-600 mb-8">Contact Us</h2>
        <p className="text-lg italic text-gray-700 max-w-2xl mx-auto mb-12">
          Want to join FitLife or need more details about our programs?  
          Fill out the form below and we’ll get in touch with you.
        </p>
        <div className="max-w-lg mx-auto bg-white p-8 rounded-2xl shadow-lg space-y-4">
          <input type="text" placeholder="Your Name" className="w-full border p-3 rounded-md" />
          <input type="email" placeholder="Your Email" className="w-full border p-3 rounded-md" />
          <textarea placeholder="Your Message" className="w-full border p-3 rounded-md"></textarea>
          <button className="bg-green-600 text-white w-full py-3 rounded-full hover:bg-green-700 transition">
            Send Message
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-green-600 py-6 text-center text-white">
        <p className="italic">© 2025 FitLife. Strong Body, Strong Mind 💪</p>
      </footer>
    </main>
  );
}