import Image from "next/image";

export default function About() {
  return (
    <div className="py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold mb-8 text-gray-800 text-center">
          About Dev Logic Info Tech Solution
        </h1>

        <div className="relative h-[420px] rounded-2xl overflow-hidden shadow-xl mb-8">
          <Image
            src="https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt="Dev Logic Info Tech Solution team collaborating around a table"
            fill
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover"
            priority
          />
        </div>

        <div className="space-y-6 text-lg text-gray-700">
          <section>
            <h2 className="text-3xl font-semibold mb-4 text-gray-800">Our Story</h2>
            <p>
              Founded with a vision to bridge the gap between technology and business
              success, Dev Logic Info Tech Solution has been at the forefront of digital
              transformation for over a decade. We started as a small team of passionate
              developers and have grown into a trusted partner for businesses of all
              sizes.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-semibold mb-4 text-gray-800">Our Mission</h2>
            <p>
              Our mission is to empower businesses with innovative technology solutions
              that drive growth, efficiency, and competitive advantage. We believe that
              every business, regardless of size, deserves access to world-class
              technology services.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-semibold mb-4 text-gray-800">Our Values</h2>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>
                <strong>Innovation:</strong> We stay ahead of the curve with the latest
                technologies and best practices
              </li>
              <li>
                <strong>Quality:</strong> We deliver solutions that meet the highest
                standards of excellence
              </li>
              <li>
                <strong>Integrity:</strong> We build trust through transparency and
                honest communication
              </li>
              <li>
                <strong>Client Focus:</strong> Your success is our success, and we&apos;re
                committed to your satisfaction
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-3xl font-semibold mb-4 text-gray-800">Why Choose Us</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-2 text-gray-800">
                  Expert Team
                </h3>
                <p>
                  Our team consists of certified professionals with years of experience
                  in their respective fields.
                </p>
              </div>
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-2 text-gray-800">
                  Proven Track Record
                </h3>
                <p>
                  We&apos;ve successfully delivered hundreds of projects across various
                  industries.
                </p>
              </div>
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-2 text-gray-800">
                  24/7 Support
                </h3>
                <p>
                  Our dedicated support team is available around the clock to assist you.
                </p>
              </div>
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-2 text-gray-800">
                  Custom Solutions
                </h3>
                <p>
                  We tailor our services to meet your specific business needs and
                  requirements.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

