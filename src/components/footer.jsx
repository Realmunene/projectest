import React from "react";

const Footer = () => {
  return (
    <footer className="bg-black border-t border-white/10 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          {/* Brand Pill */}
          <div className="inline-flex items-center border border-orange-500 rounded-full px-5 py-2">
            <span className="text-orange-500 text-xs tracking-[3px] uppercase font-bold">
              Montana LLC Playbook
            </span>
          </div>

          {/* Copyright */}
          <p className="text-white/30 text-xs">
            © 2026 Montana LLC Playbook™. Powered by Trustway Insurance Agency &amp; Dirt Legal. All rights reserved.
          </p>

          {/* Footer Links */}
          <div className="flex gap-6 text-sm">
            <a 
              href="/privacy" 
              className="text-white/40 hover:text-orange-500 transition-colors text-xs uppercase tracking-wider font-display font-bold"
            >
              Privacy Policy
            </a>
            <a 
              href="/terms" 
              className="text-white/40 hover:text-orange-500 transition-colors text-xs uppercase tracking-wider font-display font-bold"
            >
              Terms
            </a>
          </div>
        </div>

        {/* Legal Disclaimer */}
        <div className="mt-6 border-t border-white/5 pt-6 text-center">
          <p className="text-white/20 text-xs">
            This information is for educational purposes only and does not constitute legal or tax advice. 
            Please consult a qualified attorney or tax professional for advice specific to your situation.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;