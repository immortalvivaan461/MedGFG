import React from 'react'
import { NavLink } from 'react-router-dom'
import FeatureCard from '../components/miniComponents/FeatureCard'
import { Pill, Calendar, Database, Bed, PersonStanding, Eye, CircleCheckBig, } from "lucide-react";
import { useNavigate } from 'react-router-dom';
import TestinomialSection from '../components/miniComponents/TestimonialSection';

export default function LandingPage() {
    const navigate = useNavigate();

  return (
    <div>
      {/* Hero Section */}
      <section className="heroSection flex flex-col md:flex-row items-center p-2">
        {/* Left Content */}
        <div className="w-full md:w-[55%] lg:w-1/2 p-4 flex flex-col justify-center">

          <h1 className="text-[clamp(1.8rem,4vw+0.5rem,3.8rem)] font-bold mb-4">
            Connected Healthcare. Anytime. Anywhere.
          </h1>

          <p className="text-base md:text-lg mb-6">
            Your health deserves convenience, trust, and personalized care. Access top doctors, order medicines, and manage your health records all in one place.
          </p>

          <div className="flex gap-3">
            <NavLink
              to="/login"
              className="flex justify-center items-center px-4 py-1.5 border border-blue-600 text-blue-600 rounded-3xl text-xl font-medium hover:bg-blue-600 hover:text-white transition"
            >
              Login
            </NavLink>


            <NavLink to='/signup' className='flex justify-center items-center px-4 py-1.5 bg-blue-600 text-white rounded-3xl text-xl font-medium hover:bg-blue-700 transition'>Get Started</NavLink>
          </div>
        </div>

        {/* Right Image */}
        <div className="w-full  md:w-[45%] lg:w-1/2 p-4">
          <img
            src="https://res.cloudinary.com/dfqqacmzv/image/upload/v1761817556/medicareHeroIMG_mz63yq.jpg"
            alt="Healthcare services access on laptop"
            className="rounded-3xl w-full h-auto object-cover"
          />
        </div>
      </section>

      {/* Feature Section */}
      <section className="FeatureSection flex flex-col items-center py-14 px-4 bg-[#F9FBFD]">
        <h1 className="text-[clamp(1.6rem,3vw,2.4rem)] font-bold text-center mb-8">
          Everything You Need in One Healthcare Platform
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-7xl">
          <FeatureCard
            icon={<Pill className="w-8 h-8 text-blue-600" />}
            title="Order Medicines Online"
            description="Get your prescriptions delivered to your doorstep quickly and safely."
            onClick={() => navigate("/signup")}
          />

          <FeatureCard
            icon={<Calendar className="w-8 h-8 text-blue-600" />}
            title="Book Appointment With Doctors"
            description="Find and schedule consultations with specialists in just a few clicks."
            onClick={() => navigate("/signup")}
          />

          <FeatureCard
            icon={<Database className="w-8 h-8 text-blue-600" />}
            title="Store & Manage Health Records"
            description="Securely access and manage all your medical history in one place."
            onClick={() => navigate("/signup")}
          />

          <FeatureCard
            icon={<Bed className="w-8 h-8 text-blue-600" />}
            title="Check Hospital Bed Availability"
            description="Real-time updates on available beds in hospitals near you."
            onClick={() => navigate("/signup")}
          />
        </div>
      </section>

      {/* Banner */}
      <section className='banner'>
        <img src="https://res.cloudinary.com/dfqqacmzv/image/upload/v1761820873/Frame_4_sedzal.png" alt="Medicare_Connecting_Banner" className='w-full object-fill'/>
      </section>

      {/* Testonomials */}
      <section className='Testonomials className="w-full bg-gray-50"'>
        <TestinomialSection />
      </section>


      {/* Our Vision */}
      {/* <section className='Vision flex flex-col md:flex-row'>
        <div className='w-[95%] md:w-1/2'>
          <div>
            <h2>Our Vision for a Healthier Future</h2>
            <p>Medicare was founded on the belief that everyone deserves access to high-quality healthcare that is simple, transparent, and personal. We are building a digital health ecosystem that empowers patients to take control of their health journey and connects them with the care they need, whenever they need it.</p>
          </div>
          <div>
            <p><span><PersonStanding /></span><span>Access:</span> Breaking down barriers to quality medical care for all.</p>
            <p><span><Eye /></span><span>Transparency:</span>Providing clear information on services, pricing, and availability.</p>
            <p><span><CircleCheckBig /></span><span>Care Quality:</span> Partnering with top-rated doctors and institutions to ensure excellence.</p>
          </div>
        </div>
        <div className='w-[95%] md:w-1/2'>
          <div className='w-[95%] bg-[#F9FBFD]'>
            <h1>Find the Care You Need, Faster</h1>
            <p>With our integrated platform, you can handle all your healthcare needs in one place. Use our online medicine booking to get prescriptions delivered to your door. Schedule an online doctor consultation with specialists across dozens of fields without leaving home. Our hospital bed availability checker provides real-time updates for urgent care situations, giving you critical information when it matters most.</p>

            <p>The Medicare digital health records platform is your secure hub for all medical information. Easily upload, store, and share your medical history, test results, and prescriptions with any provider, ensuring continuity of care and empowering you with your own data. Your health, organized and accessible.</p>
        </div>
        </div>
      </section> */}

      <section className="Vision flex flex-col md:flex-row items-center justify-between px-6 md:px-16 py-16 bg-white">
        {/* LEFT SECTION */}
        <div className="w-full md:w-1/2 space-y-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-wide leading-tight">
              Our Vision for a Healthier Future
            </h2>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed">
              Medicare was founded on the belief that everyone deserves access to
              high-quality healthcare that is simple, transparent, and personal.
              We are building a digital health ecosystem that empowers patients to
              take control of their health journey and connects them with the care
              they need, whenever they need it.
            </p>
          </div>

          <div className="space-y-4 mt-6">
            <p className="flex items-start gap-3 text-gray-700 text-base">
              <span className="text-blue-600 text-xl"><PersonStanding /></span>
              <span><strong>Access:</strong> Breaking down barriers to quality medical care for all.</span>
            </p>
            <p className="flex items-start gap-3 text-gray-700 text-base">
              <span className="text-blue-600 text-xl"><Eye /></span>
              <span><strong>Transparency:</strong> Providing clear information on services, pricing, and availability.</span>
            </p>
            <p className="flex items-start gap-3 text-gray-700 text-base">
              <span className="text-blue-600 text-xl"><CircleCheckBig /></span>
              <span><strong>Care Quality:</strong> Partnering with top-rated doctors and institutions to ensure excellence.</span>
            </p>
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="w-full md:w-1/2 mt-10 md:mt-0 md:pl-12">
          <div className="w-full bg-[#F9FBFD] rounded-2xl shadow-sm p-8 md:p-10">
            <h1 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-4 tracking-wide">
              Find the Care You Need, Faster
            </h1>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-4">
              With our integrated platform, you can handle all your healthcare needs in one place. Use our
              <strong> online medicine booking</strong> to get prescriptions delivered to your door. Schedule an
              <strong> online doctor consultation</strong> with specialists across dozens of fields without leaving home.
              Our <strong> hospital bed availability checker</strong> provides real-time updates for urgent care situations,
              giving you critical information when it matters most.
            </p>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed">
              The Medicare <strong>digital health records platform</strong> is your secure hub for all medical information.
              Easily upload, store, and share your medical history, test results, and prescriptions with any provider,
              ensuring continuity of care and empowering you with your own data. <strong>Your health, organized and accessible.</strong>
            </p>
          </div>
        </div>
      </section>




    </div>
  )
}
