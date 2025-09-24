"use client";
import { useEffect } from "react";
import Navbar from "../components/Navbar";

export default function HomePage() {
  useEffect(() => {
    import("aos").then((AOS) => AOS.init({ duration: 800, once: true }));
  }, []);

  return (
    <>
      <Navbar />
      <main className="bg-brandWhite text-brandBlack pt-16">
        {/* Hero Section */}
        <section
          id="home"
          className="h-screen flex flex-col items-center justify-center text-center bg-cover bg-center relative bg-[url('/hero-bg-mobile.jpg')] md:bg-[url('/hero-bg.jpg')]"
        >
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="relative z-10 text-white">
            <h1 className="text-5xl md:text-6xl font-bold mb-4" data-aos="fade-down">
              Lashed by Tee 💖
            </h1>
            <p className="text-lg md:text-xl max-w-xl mx-auto mb-6" data-aos="fade-up">
              Life is short but your lashes shouldn’t be – Lashes & Education
            </p>
            <div className="flex justify-center gap-4" data-aos="zoom-in">
              <a href="#services" className="px-6 py-3 bg-brandPink text-white rounded-lg shadow hover:bg-pink-600 transition">Book Now</a>
              <a href="#academy" className="px-6 py-3 border border-white text-white rounded-lg hover:bg-white/20 transition">Courses</a>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 px-6 text-center bg-white" data-aos="fade-up">
          <h2 className="text-3xl font-semibold text-brandPink">About Me</h2>
          <div className="mt-8 flex flex-col items-center">
            <img 
              src="/about_me.jpg" 
              alt="About Tee" 
              className="w-48 h-48 md:w-56 md:h-56 rounded-full object-cover mb-6 shadow-lg" 
              data-aos="zoom-in"
            />
            <p className="max-w-2xl mx-auto text-gray-600">
              Hi, I'm Tee 👋. I started Lashed by Tee to make women feel confident while also helping new lash artists grow in the industry. Certified since [year], I combine artistry with education to empower beauty & business.
            </p>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-20 px-6 bg-gray-50">
          <h2 className="text-3xl font-semibold text-center text-brandPink" data-aos="fade-up">Services</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
            {[
              { name: "Classic", price: "R300" },
              { name: "Hybrid", price: "R400" },
              { name: "Volume", price: "R500" },
              { name: "Clusters", price: "R200" },
            ].map((service, i) => (
              <div key={service.name} className="p-6 bg-white rounded-lg shadow hover:shadow-lg transition" data-aos="fade-up" data-aos-delay={i*100}>
                <h3 className="text-xl font-semibold">{service.name}</h3>
                <p className="mt-2 text-brandPink">{service.price}</p>
                <button className="mt-4 w-full bg-brandPink text-white py-2 rounded-lg hover:bg-pink-600 transition">Book Now</button>
              </div>
            ))}
          </div>
        </section>

        {/* Academy Section */}
        <section id="academy" className="py-20 px-6 bg-white" data-aos="fade-up">
          <h2 className="text-3xl font-semibold text-center text-brandPink">Lash Academy</h2>
          <div className="mt-6 max-w-3xl mx-auto text-center text-gray-600">
            <p>
              2-day Lash Educator Course – <span className="font-bold">R3500</span><br />
              Deposit: R1500
            </p>
            <ul className="mt-4 space-y-2">
              <li>✨ Kit included</li>
              <li>✨ Live model practice</li>
              <li>✨ Certification</li>
              <li>✨ Marketing guidance</li>
              <li>✨ Vendor list</li>
            </ul>
          </div>
        </section>

        {/* Gallery Section */}
        <section id="gallery" className="py-20 px-6 bg-gray-50">
          <h2 className="text-3xl font-semibold text-center text-brandPink" data-aos="fade-up">Gallery</h2>
          
          {/* Before/After Comparison */}
          <div className="mt-10 mb-12 max-w-4xl mx-auto" data-aos="fade-up">
            <h3 className="text-xl font-semibold text-center text-brandBlack mb-6">Before & After</h3>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <div className="text-center">
                <img 
                  src="/before_1.jpg" 
                  alt="Before lash treatment" 
                  className="w-full max-w-sm h-64 object-cover rounded-lg shadow-lg"
                />
                <p className="mt-2 text-sm text-gray-600">Before</p>
              </div>
              <div className="text-center">
                <img 
                  src="/after_1.jpg" 
                  alt="After lash treatment" 
                  className="w-full max-w-sm h-64 object-cover rounded-lg shadow-lg"
                />
                <p className="mt-2 text-sm text-gray-600">After</p>
              </div>
            </div>
          </div>

          {/* Lash Types Info */}
          <div className="mt-10 mb-12 max-w-2xl mx-auto text-center" data-aos="fade-up">
            <h3 className="text-xl font-semibold text-center text-brandBlack mb-6">Different Lash Types</h3>
            <img 
              src="/info_pic.jpg" 
              alt="Different types of lashes" 
              className="w-full max-w-md mx-auto h-auto object-cover rounded-lg shadow-lg"
            />
          </div>

          {/* Regular Gallery */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="text-center" data-aos="zoom-in" data-aos-delay={100}>
              <img 
                src="/pic_1.jpg" 
                alt="Lash work example 1" 
                className="w-full h-64 object-cover rounded-lg shadow-lg"
              />
            </div>
            <div className="text-center" data-aos="zoom-in" data-aos-delay={200}>
              <img 
                src="/pic_2.jpg" 
                alt="Lash work example 2" 
                className="w-full h-64 object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 px-6 bg-white text-center" data-aos="fade-up">
          <h2 className="text-3xl font-semibold text-brandPink">Contact</h2>
          <p className="mt-4 text-gray-600">
            📍 Salt River, Cape Town <br />
            📞 WhatsApp: <a rel="noopener" href="https://wa.me/27681114134" target="_blank" className="text-brandPink underline">+27 68 111 4134</a>
          </p>
          <div className="mt-6 flex justify-center gap-4">
            <a rel="noopener" href="https://instagram.com/lashedby.tee___" target="_blank" className="text-pink-600">Instagram</a>
            <a rel="noopener" href="https://tiktok.com/@lashedby.tee_" target="_blank" className="text-pink-600">TikTok</a>
          </div>
        </section>

        <footer className="py-6 text-center bg-gray-100 text-gray-600">© {new Date().getFullYear()} Lashed by Tee. All rights reserved.</footer>
      </main>
    </>
  );
}
