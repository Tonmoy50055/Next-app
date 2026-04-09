import {
  FaShieldAlt,
  FaMoneyBillWave,
  FaUserTie,
  FaHeadset,
  FaEye,
  FaUsers,
  FaLaptop,
  FaLeaf,
  FaMapMarkerAlt
} from 'react-icons/fa'

const reasons = [
  {
    title: 'Budget-Friendly & Personalized',
    icon: <FaMoneyBillWave />,
    desc: 'We design travel solutions tailored to each client’s needs and budget instead of using a one-size-fits-all approach.',
  },
  {
    title: 'Expert Guidance & Strategy',
    icon: <FaUserTie />,
    desc: 'Led by an experienced management team, we provide complete travel guidance and strategic planning for your journey.',
  },
  {
    title: 'Superior Post-Sales Service',
    icon: <FaHeadset />,
    desc: 'Our support doesn’t stop after booking. Our team assists you throughout your entire travel journey.',
  },
  {
    title: 'Transparency',
    icon: <FaEye />,
    desc: 'Clear pricing, detailed breakdowns, and no hidden costs—what you see is what you pay.',
  },
  {
    title: 'Customer-Centric Approach',
    icon: <FaUsers />,
    desc: 'We focus on designing meaningful travel experiences backed by a dedicated support team.',
  },
  {
    title: 'Modern Approach',
    icon: <FaLaptop />,
    desc: 'We use digital tools for fast bookings, efficient communication, and seamless documentation.',
  },
  {
    title: 'Sustainability',
    icon: <FaLeaf />,
    desc: 'We promote eco-friendly travel practices and support local communities through sustainable tourism initiatives.',
  },
]

export default function WhyChooseUsPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <section className="relative h-50 md:h-80 w-full overflow-hidden group">
        <img
          src="/media/overview/whychoose.jpg"
          alt="Airlines"
          className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform! duration-700! ease-in-out!"
        />

        <div className="absolute inset-0 bg-black opacity-60 md:opacity-50" />

        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
          <h1 className="text-xl md:text-3xl font-semibold text-white tracking-wide mb-4">
            Why Choose Gen Z Travels
          </h1>
          <p className="text-sm md:text-lg text-gray-200 max-w-2xl">
            Commitment to service quality, transparency, and operational excellence.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 md:px-6 py-12">
        <p className="text-slate-600 text-base font-medium text-center mb-10 leading-relaxed">
          Organizations choose Gen Z Travels because of our commitment to delivering
          reliable, efficient, and customer-focused travel management solutions.
        </p>

        <div className="space-y-10">
          <div className="flex items-start gap-4">
            <div className="shrink-0 text-[#00026E] text-xl mt-1">
              <FaShieldAlt />
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-1">
                Authorized & Trustworthy
              </h3>
              <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                We hold all necessary government and international certifications like:
              </p>
              <ul className='list-disc ml-8 py-2 space-y-1'>
                <li className='font-medium'>
                  International Air Transport Association (IATA)
                </li>
                <li className='font-medium'>
                  Member of the Tour Operators Association of Bangladesh (TOAB)
                </li>
                <li className='font-medium'>
                  Civil Aviation Authority
                </li>
                <li className='font-medium'>
                  Government Business License and Certifications
                </li>
              </ul>
             <p>These credentials reflect our commitment to professional and fully compliant services.</p>
            </div>
          </div>

          {reasons?.map((item, index) => (
            <div key={index} className="flex items-start gap-4">
              <div className="shrink-0 text-[#00026E] text-xl mt-1">
                {item.icon}
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-1">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="my-8 border-t border-gray-200" />

        <div className="flex items-start gap-3 shadow-sm p-5 rounded-sm">
          <FaMapMarkerAlt className="text-[#00026E] mt-1" />
          <div>
            <h3 className="text-xl font-semibold mb-2 text-[#00026E]">
              Corporate Office
            </h3>
            <p className="text-gray-600 leading-relaxed">
              E-10/1-2 (9th Floor, East Side),
              Paltan China Town <br />
              67/1-68 New Paltan <br />
              Dhaka-1000, Bangladesh
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}