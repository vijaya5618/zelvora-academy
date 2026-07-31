export default function Footer() {
  return (
    <footer
      id="contact"
      className="bg-slate-950 border-t border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid md:grid-cols-4 gap-12">

          {/* Brand */}
          <div>

            <h2 className="text-3xl font-bold text-white">
              Zelvora Academy
            </h2>

            <p className="mt-4 text-slate-400 leading-7">
              Learn. Build. Get Certified.
            </p>

            <p className="mt-4 text-slate-500 leading-7">
              Empowering future software engineers through practical learning,
              real-world projects, internships, and career-focused programmes.
            </p>

          </div>

          {/* Quick Links */}
          <div>

            <h3 className="text-lg font-semibold text-white mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-slate-400">

              <li>
                <a href="#home" className="hover:text-blue-400 transition">
                  Home
                </a>
              </li>

              <li>
                <a href="#programmes" className="hover:text-blue-400 transition">
                  Programmes
                </a>
              </li>

              <li>
                <a href="#pricing" className="hover:text-blue-400 transition">
                  Pricing
                </a>
              </li>

              <li>
                <a href="#about" className="hover:text-blue-400 transition">
                  About Us
                </a>
              </li>

            </ul>

          </div>

          {/* Support */}
          <div>

            <h3 className="text-lg font-semibold text-white mb-5">
              Support
            </h3>

            <ul className="space-y-3 text-slate-400">

              <li>
                <a href="#contact" className="hover:text-blue-400 transition">
                  Contact
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-blue-400 transition">
                  FAQ
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-blue-400 transition">
                  Privacy Policy
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-blue-400 transition">
                  Terms & Conditions
                </a>
              </li>

            </ul>

          </div>

          {/* Contact */}
          <div>

            <h3 className="text-lg font-semibold text-white mb-5">
              Contact
            </h3>

            <div className="space-y-3 text-slate-400">

              <p>📧 zelvora@launchpadcredentials.com</p>
              <p>📱 +91 79895 01526</p>
              <p>📍 India</p>

            </div>

          </div>

        </div>

        {/* Bottom */}

        <div className="mt-16 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Zelvora Academy. All Rights Reserved.
          </p>

          <div className="flex gap-6 text-slate-500 text-sm">

            <a href="#" className="hover:text-blue-400 transition">
              LinkedIn
            </a>

            <a href="#" className="hover:text-blue-400 transition">
              GitHub
            </a>

            <a href="#" className="hover:text-blue-400 transition">
              Instagram
            </a>

          </div>

        </div>

      </div>

    </footer>
  );
}