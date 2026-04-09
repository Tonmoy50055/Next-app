'use client'

import {
  FaPlane,
  FaBriefcase,
  FaPassport,
  FaHotel,
  FaUsers,
  FaShieldAlt,
  FaHandshake,
  FaUserTie
} from 'react-icons/fa'

export default function OurServicesPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <section className="relative h-50 md:h-80 w-full overflow-hidden group">
        <img
          src="/media/overview/ourservices.jpg"
          alt="Travel Services"
          className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform! duration-700! ease-in-out!"
        />
        <div className="absolute inset-0 bg-black opacity-60 md:opacity-40" />

        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
          <h1 className="text-2xl md:text-3xl font-semibold text-white tracking-wide mb-4">
            Our Services
          </h1>
          <p className="text-md md:text-lg text-gray-200 max-w-2xl">
            Comprehensive travel management solutions tailored for corporate and individual travelers.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 md:px-6 py-12 space-y-8">
        <section className="grid md:grid-cols-2 gap-4">
          {/* Air Ticketing */}
          <div className="bg-white rounded-md shadow-sm p-6 hover:shadow-md transition">
            <div className="flex items-center gap-3 mb-4">
              <FaPlane className="text-[#00026E] text-xl" />
              <h2 className="text-xl font-semibold">Air Ticketing</h2>
            </div>
            <ul className="text-gray-600 list-disc list-inside space-y-1">
              <li>Domestic and international airline ticket booking</li>
              <li>Access to competitive airline fares</li>
              <li>Corporate travel ticket management</li>
              <li>Group booking arrangements</li>
              <li>Emergency and last-minute bookings</li>
            </ul>
          </div>

          {/* Corporate Travel Management */}
          <div className="bg-white rounded-md shadow-sm p-6 hover:shadow-md transition">
            <div className="flex items-center gap-3 mb-4">
              <FaBriefcase className="text-[#00026E] text-xl" />
              <h2 className="text-xl font-semibold">Corporate Travel Management</h2>
            </div>
            <p className="text-gray-600 mb-2">
              End-to-end travel management solutions for organizations. Services include:
            </p>
            <ul className="text-gray-600 list-disc list-inside space-y-1">
              <li>Employee travel coordination</li>
              <li>Executive travel planning</li>
              <li>Travel itinerary management</li>
              <li>Travel cost optimization</li>
              <li>Corporate travel policy compliance</li>
            </ul>
          </div>

          {/* Visa Assistance */}
          <div className="bg-white rounded-md shadow-sm p-6 hover:shadow-md transition">
            <div className="flex items-center gap-3 mb-4">
              <FaPassport className="text-[#00026E] text-xl" />
              <h2 className="text-xl font-semibold">Visa Assistance & Travel Documentation</h2>
            </div>
            <ul className="text-gray-600 list-disc list-inside space-y-1">
              <li>Visa application consultation</li>
              <li>Embassy appointment assistance</li>
              <li>Documentation verification</li>
              <li>Travel document preparation</li>
            </ul>
          </div>

          {/* Hotel Booking */}
          <div className="bg-white rounded-md shadow-sm p-6 hover:shadow-md transition">
            <div className="flex items-center gap-3 mb-4">
              <FaHotel className="text-[#00026E] text-xl" />
              <h2 className="text-xl font-semibold">Hotel & Accommodation Booking</h2>
            </div>
            <ul className="text-gray-600 list-disc list-inside space-y-1">
              <li>Corporate hotel bookings worldwide</li>
              <li>Negotiated hotel rates</li>
              <li>Group accommodation management</li>
              <li>Business travel accommodation support</li>
            </ul>
          </div>

          {/* Corporate Tours & Business Travel */}
          <div className="bg-white rounded-md shadow-sm p-6 hover:shadow-md transition">
            <div className="flex items-center gap-3 mb-4">
              <FaUsers className="text-[#00026E] text-xl" />
              <h2 className="text-xl font-semibold">Corporate Tours & Business Travel</h2>
            </div>
            <ul className="text-gray-600 list-disc list-inside space-y-1">
              <li>Corporate retreats</li>
              <li>Team-building tours</li>
              <li>Conference travel arrangements</li>
              <li>Business delegation travel coordination</li>
            </ul>
          </div>

          {/* Travel Insurance */}
          <div className="bg-white rounded-md shadow-sm p-6 hover:shadow-md transition">
            <div className="flex items-center gap-3 mb-4">
              <FaShieldAlt className="text-[#00026E] text-xl" />
              <h2 className="text-xl font-semibold">Travel Insurance</h2>
            </div>
            <ul className="text-gray-600 list-disc list-inside space-y-1">
              <li>International travel insurance</li>
              <li>Corporate travel protection plans</li>
              <li>Emergency travel coverage support</li>
            </ul>
          </div>
        </section>

        {/* CORPORATE TRAVEL SOLUTIONS */}
        <section className="bg-blue-50 border-l-4 border-[#00026E] rounded-md p-6 md:p-8">
          <h2 className="text-2xl font-semibold text-[#00026E] mb-4">Corporate Travel Solutions</h2>
          <p className="text-gray-700 mb-3">
            Gen Z Travels offers tailor-made travel solutions specifically designed for corporate organizations.
            Our services help organizations manage travel efficiently through:
          </p>
          <ul className="text-gray-700 list-disc list-inside space-y-1">
            <li>Structured travel planning</li>
            <li>Cost-efficient airfare procurement</li>
            <li>Reliable booking support</li>
            <li>Fast response to urgent travel requirements</li>
            <li>Professional travel advisory</li>
          </ul>
          <p className="text-gray-700 mt-3">
            This allows companies to focus on their core business operations while we manage their travel logistics.
          </p>
        </section>

        {/* PROFESSIONAL STANDARDS & ETHICS */}
        <section className="bg-white rounded-md shadow-sm p-6 md:p-8">
          <div className="flex items-center gap-3 mb-4">
            <FaShieldAlt className="text-[#00026E] text-xl" />
            <h2 className="text-2xl font-semibold text-[#00026E]">Professional Standards & Ethics</h2>
          </div>
          <ul className="text-gray-600 list-disc list-inside space-y-1">
            <li>Transparency in pricing and services</li>
            <li>Confidential handling of corporate travel information</li>
            <li>Ethical supplier partnerships</li>
            <li>Compliance with international aviation standards</li>
            <li>Customer-centric service delivery</li>
          </ul>
          <p className="text-gray-600 mt-3">
            All client travel information and pricing agreements remain strictly confidential.
          </p>
        </section>

        {/* VENDOR PARTNERSHIP */}
        <section className="bg-blue-50 border-l-4 border-[#00026E] rounded-md p-6 md:p-8">
          <div className="flex items-center gap-3 mb-4">
            <FaHandshake className="text-[#00026E] text-xl" />
            <h2 className="text-2xl font-semibold text-[#00026E]">Vendor Partnership Opportunity</h2>
          </div>
          <p className="text-gray-700 mb-3">
            Gen Z Travels invites organizations to establish long-term corporate travel partnerships.
            As a corporate travel vendor, we provide:
          </p>
          <ul className="text-gray-700 list-disc list-inside space-y-1">
            <li>Corporate airline ticketing</li>
            <li>Executive travel coordination</li>
            <li>Visa assistance and documentation support</li>
            <li>Hotel reservations</li>
            <li>Corporate group travel arrangements</li>
          </ul>
          <p className="text-gray-700 mt-3">
            Our objective is to become a reliable travel management partner supporting the operational needs of your organization.
          </p>
        </section>
      </div>
    </div>
  )
}