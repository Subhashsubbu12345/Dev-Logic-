import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Welcome to Dev Logic Info Tech Solution
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            Transforming businesses through innovative technology solutions
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/services"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Our Services
            </Link>
            <Link
              href="/contact"
              className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition"
            >
              Get Started
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-8 text-gray-800">
            About Dev Logic Info Tech Solution
          </h2>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <p className="text-lg text-gray-700 mb-4">
                Dev Logic Info Tech Solution is a leading technology company dedicated to
                helping businesses thrive in the digital age. With years of
                experience and a team of expert developers, we deliver cutting-edge
                solutions tailored to your unique needs.
              </p>
              <p className="text-lg text-gray-700 mb-4">
                Our mission is to empower businesses with innovative technology that
                drives growth, efficiency, and success. We combine technical expertise
                with creative problem-solving to deliver results that exceed
                expectations.
              </p>
              <Link
                href="/about"
                className="inline-block text-blue-600 font-semibold hover:underline"
              >
                Learn more about us →
              </Link>
            </div>
            <div className="relative h-64 rounded-lg overflow-hidden shadow-lg">
              <Image
                src="https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1400&q=80"
                alt="Dev Logic Info Tech Solution headquarters building"
                fill
                sizes="(max-width: 768px) 100vw, 480px"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
            Our Services
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-md hover:shadow-lg transition">
              <div className="bg-blue-100 w-16 h-16 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">🌐</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-800">
                Web Development
              </h3>
              <p className="text-gray-600">
                Custom websites and web applications built with modern technologies
              </p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-md hover:shadow-lg transition">
              <div className="bg-green-100 w-16 h-16 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">📱</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-800">
                Mobile Apps
              </h3>
              <p className="text-gray-600">
                Native and cross-platform mobile applications for iOS and Android
              </p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-md hover:shadow-lg transition">
              <div className="bg-purple-100 w-16 h-16 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">🤖</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-800">
                AI Solutions
              </h3>
              <p className="text-gray-600">
                Intelligent automation and AI-powered solutions for your business
              </p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-md hover:shadow-lg transition">
              <div className="bg-orange-100 w-16 h-16 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">☁️</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-800">
                Cloud Consulting
              </h3>
              <p className="text-gray-600">
                Cloud migration, infrastructure setup, and optimization services
              </p>
            </div>
          </div>
          <div className="text-center mt-12">
            <Link
              href="/services"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition inline-block"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8">
            Let&apos;s discuss how we can help transform your business with technology
          </p>
          <Link
            href="/contact"
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition inline-block"
          >
            Contact Us Today
          </Link>
        </div>
      </section>
    </div>
  );
}

