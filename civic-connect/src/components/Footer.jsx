function Footer() {
  return (
    <footer className="bg-slate-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-8 py-10 grid md:grid-cols-3 gap-8">

        {/* Project Info */}
        <div>
          <h2 className="text-2xl font-bold">
            Smart India
          </h2>

          <p className="text-slate-300 mt-3">
            AI-powered civic issue reporting platform
            helping citizens report road damage,
            drainage problems, garbage issues and
            street light failures.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-3">
            Quick Links
          </h3>

          <ul className="space-y-2 text-slate-300">
            <li>Home</li>
            <li>About</li>
            <li>FAQ</li>
            <li>Login</li>
            <li>Register</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-xl font-semibold mb-3">
            Contact
          </h3>

          <p className="text-slate-300">
            Email: support@smartindia.com
          </p>

          <p className="text-slate-300">
            Phone: +91 9876543210
          </p>

          <p className="text-slate-300">
            Pune, Maharashtra, India
          </p>
        </div>

      </div>

      {/* Bottom Line */}
      <div className="border-t border-slate-700 py-4 text-center text-slate-400">
        © 2026 Smart India Civic Connect. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;