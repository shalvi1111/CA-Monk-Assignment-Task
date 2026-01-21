export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#0b0c10] to-[#05060a] text-gray-400 mt-20">
      
      {/* TOP SECTION */}
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-12 gap-10">
        
        {/* BRAND */}
        <div className="col-span-12 md:col-span-4">
          <h2 className="text-white text-lg font-semibold flex items-center gap-2">
            CA MONK
          </h2>
          <p className="mt-4 text-sm leading-relaxed">
            Empowering the next generation of financial leaders with tools,
            community, and knowledge.
          </p>
        </div>

        {/* RESOURCES */}
        <div className="col-span-6 md:col-span-2">
          <h3 className="text-white text-sm font-semibold uppercase tracking-wide">
            Resources
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="hover:text-white cursor-pointer">Blog</li>
            <li className="hover:text-white cursor-pointer">Webinars</li>
            <li className="hover:text-white cursor-pointer">Case Studies</li>
          </ul>
        </div>

        {/* PLATFORM */}
        <div className="col-span-6 md:col-span-2">
          <h3 className="text-white text-sm font-semibold uppercase tracking-wide">
            Platform
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="hover:text-white cursor-pointer">Job Board</li>
            <li className="hover:text-white cursor-pointer">Practice Tests</li>
            <li className="hover:text-white cursor-pointer">Mentorship</li>
          </ul>
        </div>

        {/* CONNECT */}
        <div className="col-span-12 md:col-span-4">
          <h3 className="text-white text-sm font-semibold uppercase tracking-wide">
            Connect
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="hover:text-white cursor-pointer">LinkedIn</li>
            <li className="hover:text-white cursor-pointer">Twitter</li>
            <li className="hover:text-white cursor-pointer">Instagram</li>
          </ul>
        </div>

      </div>

      {/* DIVIDER */}
      <div className="border-t border-gray-800" />

      {/* BOTTOM BAR */}
      <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
        <p>© 2024 CA Monk. All rights reserved.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <span className="hover:text-white cursor-pointer">Privacy Policy</span>
          <span className="hover:text-white cursor-pointer">Terms of Service</span>
        </div>
      </div>

    </footer>
  );
}
