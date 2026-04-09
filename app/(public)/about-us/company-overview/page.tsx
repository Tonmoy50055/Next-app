import Image from 'next/image'
import {
  FaMapMarkerAlt,
  FaEnvelope,
  FaGlobe,
  FaFacebook,
  FaBuilding,
  FaShieldAlt,
  FaCheckCircle
} from 'react-icons/fa'
import { FaUserTie } from 'react-icons/fa6'
import { GrCertificate } from "react-icons/gr"

export default function CompanyOverviewPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <section className="relative h-50 md:h-80 w-full overflow-hidden group">
        <img
          src="/media/overview/overviewcover.jpg"
          alt="Airlines"
          className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform! duration-700! ease-in-out!"
        />

        <div className="absolute inset-0 bg-black opacity-60 md:opacity-40" />

        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
          <h1 className="text-xl md:text-3xl font-semibold text-white tracking-wide mb-4">
            Gen Z Travels
          </h1>
          <p className="text-sm md:text-lg text-gray-200 max-w-2xl">
            Delivering seamless, reliable, and professional travel management
            solutions for businesses and individuals.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 md:px-6 py-12 space-y-8 md:space-y-12">
        <section className="grid md:grid-cols-2 gap-4 md:gap-6">
          <div className="bg-white rounded-md shadow-sm p-6 hover:shadow-md transition">
            <div className="flex items-center gap-3 mb-4">
              <FaBuilding className="text-[#00026E] text-xl" />
              <h2 className="text-xl font-semibold">Corporate Office</h2>
            </div>

            <p className="flex items-start gap-3 text-gray-600 leading-relaxed">
              <FaMapMarkerAlt className="mt-1 text-[#00026E]" />
              <span>
                E-10/1-2 (9th Floor, East Side) <br />
                Paltan China Town <br />
                67/1–68 New Paltan, Dhaka, Bangladesh
              </span>
            </p>
          </div>

          <div className="bg-white rounded-md shadow-sm p-6 hover:shadow-md transition">
            <div className="flex items-center gap-3 mb-4">
              <FaEnvelope className="text-[#00026E] text-xl" />
              <h2 className="text-xl font-semibold">Contact</h2>
            </div>

            <div className="space-y-3 text-gray-600">
              <p className="flex items-center gap-3">
                <FaEnvelope className="text-[#00026E]" />
                info.genztravels@gmail.com
              </p>

              <p className="flex items-center gap-3">
                <FaGlobe className="text-[#00026E]" />
                www.genztravels.net
              </p>

              <p className="flex items-center gap-3">
                <FaFacebook className="text-[#00026E]" />
                facebook.com/genztravelsbd
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white rounded-md shadow-sm p-8 md:p-10">
          <h2 className="text-xl md:text-3xl font-semibold mb-6 text-[#00026E]">
            Company Overview
          </h2>

          <div className="space-y-5 text-gray-600 leading-relaxed">
            <p>
              Gen Z Travels is a professional travel management company based
              in Bangladesh, providing reliable and cost-effective travel
              solutions for corporate organizations, institutions, and
              individual travelers.
            </p>

            <div>
              <p className='font-semibold'>The company specializes in:</p>
              <ul className='list-disc ml-8'>
                <li>Corporate travel management</li>
                <li>International and domestic air ticketing</li>
                <li>Visa assistance and travel documentation</li>
                <li>Global hotel reservations</li>
                <li>Corporate and group travel coordination</li>
                <li>Tour package management</li>
              </ul>
            </div>

            <p>
              With a growing network of airline partners, travel suppliers, and
              hospitality providers, the company ensures seamless travel
              experiences for organizations requiring efficiency, reliability,
              and precision in travel operations.
            </p>

            <div className="w-full h-48 sm:h-60 md:h-75 relative">
              <Image
                src="/media/overview/overview.jpg"
                alt="OverView"
                fill
                className="object-cover"
              />
            </div>


            <div className="bg-blue-50 border-l-4 border-[#00026E] p-4 rounded-md">
              <p className="text-gray-700">
                Our objective is to simplify travel processes while maintaining
                high standards of professionalism, transparency, and
                operational reliability.
              </p>
            </div>
          </div>
        </section>

        <section className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-md shadow-sm p-6 md:p-8 hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-4 text-[#00026E]">
              Vision
            </h3>
            <p className="text-gray-600 leading-relaxed">
              To become one of the most trusted corporate travel management
              companies in Bangladesh, delivering innovative, efficient, and
              customer-focused travel solutions.
            </p>
          </div>

          <div className="bg-white rounded-md shadow-sm p-6 md:p-8 hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-4 text-[#00026E]">
              Mission
            </h3>
            <ul className="space-y-3 text-gray-600">
              {[
                'Efficient travel management',
                'Transparent and competitive pricing',
                'Strong partnerships with airlines and global suppliers',
                'Reliable customer support for corporate clients',
                'Technology-driven travel solutions',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <FaCheckCircle className="text-[#00026E] mt-1" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-linear-to-br from-[#00026E]/5 to-white border border-[#00026E]/10 rounded-xl p-8 md:p-12">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center gap-2 mb-3">
              <GrCertificate className="text-2xl text-[#00026E]" />
              <h3 className="text-xl md:text-3xl font-semibold text-[#00026E]">
                Our Certifications
              </h3>
            </div>

            <p className="text-gray-600 text-sm md:text-base leading-relaxed">
              We are officially recognized and certified by national and international
              aviation and regulatory authorities, ensuring full compliance,
              transparency, and professional service standards.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            <div className="flex flex-col items-center justify-center text-center p-5 bg-white rounded-lg border border-gray-100 shadow-sm hover:shadow-md transition group">
              <img
                src="/media/overview/IATAlogo.png"
                alt="IATA"
                className="h-12 mb-3 object-contain transition-all! duration-500!"
              />
              <p className="text-sm font-medium text-gray-700">
                International Air Transport Association (IATA)
              </p>
            </div>

            <div className="flex flex-col items-center justify-center text-center p-5 bg-white rounded-lg border border-gray-100 shadow-sm hover:shadow-md transition group">
              <img
                src="/media/overview/toablogo.webp"
                alt="TOAB"
                className="h-12 mb-3 object-contain"
              />
              <p className="text-sm font-medium text-gray-700">
                Member of the Tour Operators Association of Bangladesh (TOAB)
              </p>
            </div>

            <div className="flex flex-col items-center justify-center text-center p-5 bg-white rounded-lg border border-gray-100 shadow-sm hover:shadow-md transition group">
              <img
                src="/media/overview/caablogo.png"
                alt="CAAB"
                className="h-12 mb-3 object-contain"
              />
              <p className="text-sm font-medium text-gray-700">
                Civil Aviation Authority
              </p>
            </div>

            <div className="flex flex-col items-center justify-center text-center p-5 bg-white rounded-lg border border-gray-100 shadow-sm hover:shadow-md transition group">
              <img
                src="/media/overview/govtlogo.png"
                alt="Government License"
                className="h-12 mb-3 object-contain"
              />
              <p className="text-sm font-medium text-gray-700">
                Government Business License and Certifications
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white rounded-md shadow-sm p-8 md:p-10">
          <div className="flex items-center gap-3 mb-6">
            <FaShieldAlt className="text-[#00026E] text-lg md:text-xl" />
            <h2 className="text-lg md:text-2xl font-semibold text-[#00026E]">
              Legal Identity & Compliance
            </h2>
          </div>

          <p className="text-gray-600 mb-6">
            Gen Z Travels operates in full compliance with aviation,
            commercial, and financial regulations of Bangladesh, ensuring
            transparency and operational reliability.
          </p>

          <div>
            <h3 className="font-semibold mb-3">
              The company operates under the regulatory framework of :
            </h3>
            <ul className="space-y-2 list-disc ml-8 text-gray-600">
              <li>Civil Aviation Authority of Bangladesh (CAAB)</li>
              <li>Civil Aviation Act 2017</li>
              <li> International Air Transport Association (IATA) rules</li>
              <li>Bangladesh Bank foreign exchange regulations</li>
              <li>Consumer Rights Protection Act 2009</li>
              <li>Money Laundering Prevention Act 2012</li>
            </ul>
          </div>
        </section>

        <section className="bg-white rounded-md shadow-sm p-6 md:p-8">
          <div className="flex items-center gap-3 mb-4">
            <FaUserTie className="text-[#00026E] text-xl" />
            <h2 className="text-xl md:text-2xl font-semibold text-[#00026E]">Management Representation</h2>
          </div>

          <p className="mb-2 mt-8">
            <strong>Proprietor:</strong> <span className="text-[#00026E] font-semibold">Sheikh Sonia Rahman</span>
          </p>

          <p className="mb-1 mt-2">
            <strong>Authorized Representative:</strong> Helal Khan
          </p>
          <p className="mb-4">
            <strong>Position:</strong> Chief Operating Officer (COO)
          </p>

          <p className="text-gray-600">
            Gen Z Travels is supported by a professional team dedicated to efficient travel planning,
            supplier coordination, and delivering excellent customer service.
          </p>
        </section>
      </div>
    </div>
  )
}