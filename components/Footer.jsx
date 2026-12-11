import Link from "next/link";
import { FaFacebookF, FaXTwitter, FaInstagram } from "react-icons/fa6";
// import CurrentYear from "@/components/CurrentYear";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaPizzaSlice } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="mt-auto bg-red-900 text-orange-50">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 md:grid-cols-4">
        {/* Logo + description */}
        <div>
          <h3 className="flex items-center gap-2 text-2xl font-bold">
            <FaPizzaSlice className="text-orange-400" />
            <span className="font-display">
              PizzaHub<span className="text-orange-400">.</span>
            </span>
          </h3>
          <p className="mt-3 text-sm text-orange-100">
            Discover local pizza shops, browse menus and get hot, fresh pizza delivered to your door.
          </p>
        </div>

        {/* Links */}
        <div>
          <h4 className="mb-3 font-bold">Quick Links</h4>
          <ul className="space-y-2 text-sm text-orange-100">
            <li><Link href="/" className="hover:text-white">Home</Link></li>
            <li><Link href="/menu" className="hover:text-white">Browse Menu</Link></li>
            <li><Link href="/login" className="hover:text-white">Sign In</Link></li>
            <li><Link href="/register" className="hover:text-white">Sign Up</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="mb-3 font-bold">Contact</h4>
          <ul className="space-y-3 text-sm text-orange-100">
            <li className="flex items-center gap-2"><FaMapMarkerAlt /> Barishal, Bangladesh</li>
            <li className="flex items-center gap-2"><FaPhoneAlt /> +880 1234-567890</li>
            <li className="flex items-center gap-2"><FaEnvelope /> support@pizzahub.com</li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h4 className="mb-3 font-bold">Follow Us</h4>
          <div className="flex gap-4 text-xl">
            <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X" className="hover:text-white">
              <FaXTwitter />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="hover:text-white">
              <FaFacebookF />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="hover:text-white">
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-red-800 py-4 text-center text-sm text-orange-200">
        {/* © <CurrentYear /> PizzaHub. All rights reserved. */}
        © 2026 PizzaHub. All rights reserved.
      </div>
    </footer>
  );
}