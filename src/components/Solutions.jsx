import React from "react";
import { FaSolarPanel, FaLock, FaBatteryFull, FaTools } from "react-icons/fa";

export default function Solutions() {
  return (
    <section id="solutions" className="py-20 bg-gray-100">
      <div className="container mx-auto max-w-5xl text-center px-4">
        <h2 className="text-3xl font-bold text-[#160066] mb-4">Our Solutions</h2>
        <p className="mb-12 text-gray-700">
          We offer reliable and modern electrical and solar solutions tailored for homes, commercial buildings, and industrial environments.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Solar System Installation */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-4xl text-yellow-500 mb-4">
              <FaSolarPanel />
            </div>
            <h3 className="text-[#160066] font-semibold mb-2">Solar System Installation</h3>
            <p>Installation of solar panels, inverters, and backup systems to reduce electricity costs.</p>
          </div>

          {/* Electrical Wiring */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-4xl text-blue-500 mb-4">
              <FaTools />
            </div>
            <h3 className="text-[#160066] font-semibold mb-2">Electrical Wiring</h3>
            <p>Safe and certified wiring for homes, offices, and industrial buildings.</p>
          </div>

          {/* Generator Installation / Power Backup */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-4xl text-green-500 mb-4">
              <FaBatteryFull />
            </div>
            <h3 className="text-[#160066] font-semibold mb-2">Generator Installation</h3>
            <p>Supply, installation, and maintenance of diesel and petrol generators.</p>
          </div>

          {/* CCTV Surveillance Systems */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-4xl text-red-500 mb-4">
              <FaLock />
            </div>
            <h3 className="text-[#160066] font-semibold mb-2">CCTV Surveillance Systems</h3>
            <p>Modern security camera installation to protect homes and businesses.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
