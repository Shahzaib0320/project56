import Image from 'next/image'

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-4 py-20 bg-gradient-to-r from-blue-100 to-blue-50">
        <div className="max-w-xl text-center md:text-left">
          <h1 className="text-5xl font-bold text-blue-800 mb-6">
            Power Your Business with Techify
          </h1>
          <p className="text-lg text-gray-700 mb-6">
            We build scalable tech solutions for startups & enterprises.
          </p>
          <a
            href="/contact"
            className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 transition"
          >
            Get in Touch
          </a>
        </div>

        <div className="mt-10 md:mt-0">
          <Image
            src="/doctor.jpg"
            alt="Tech Illustration"
            width={500}
            height={400}
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-white">
        <h2 className="text-3xl font-bold text-center mb-12">Our Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="p-6 bg-blue-50 rounded shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">Web Development</h3>
            <p className="text-gray-600">
              Fast, responsive websites & apps tailored to your business.
            </p>
          </div>
          <div className="p-6 bg-blue-50 rounded shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">Cloud Integration</h3>
            <p className="text-gray-600">
              Scalable cloud solutions with AWS, GCP, and Azure.
            </p>
          </div>
          <div className="p-6 bg-blue-50 rounded shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">UI/UX Design</h3>
            <p className="text-gray-600">
              Modern, clean designs that drive user engagement.
            </p>
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="py-16 px-4 bg-blue-600 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to launch your product?</h2>
        <p className="mb-6 text-lg">Let’s discuss your idea and make it real.</p>
        <a
          href="/contact"
          className="bg-white text-blue-600 px-6 py-3 rounded hover:bg-gray-200 transition"
        >
          Contact Us
        </a>
      </section>
    </div>
  )
}

export default Home
