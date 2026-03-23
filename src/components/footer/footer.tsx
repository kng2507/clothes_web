import Link from "next/link";
import { Facebook, Instagram, Mail, MapIcon, Phone } from "lucide-react"; // Bạn cần cài lucide-react: npm i lucide-react

export default function Footer() {
  return (
    <footer className="  bg-gradient-to-t bg-blue-900/20 text-white mt-16">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Tiêu đề */}
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Contact with us
          </h2>
          <p className="text-blue-200 text-lg">We're here to help!</p>
        </div>

        {/* Các liên kết mạng xã hội và liên hệ */}
        <div className="flex flex-wrap justify-center gap-8 md:gap-12">
          {/* Facebook */}
          <Link
            href="https://www.facebook.com/" // Thay bằng link thật
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center gap-3 transition-all duration-300 hover:scale-110"
          >
            <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-sm group-hover:bg-white/20 transition-colors">
              <Facebook className="w-8 h-8" />
            </div>
            <span className="text-lg font-medium">Facebook</span>
          </Link>

          {/* Instagram */}
          <Link
            href="https://www.instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center gap-3 transition-all duration-300 hover:scale-110"
          >
            <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-sm group-hover:bg-white/20 transition-colors">
              <Instagram className="w-8 h-8" />
            </div>
            <span className="text-lg font-medium">Instagram</span>
          </Link>

          {/* Email */}
          <Link
            href="mailto:your@email.com" // Thay bằng email thật
            className="group flex flex-col items-center gap-3 transition-all duration-300 hover:scale-110"
          >
            <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-sm group-hover:bg-white/20 transition-colors">
              <Mail className="w-8 h-8" />
            </div>
            <span className="text-lg font-medium">Email</span>
          </Link>

          {/* Location */}
          <Link
            href="https://www.google.com/maps/place/HKT+Hotdog+%26+Coffee/@16.0483768,108.2420222,17z/data=!4m7!3m6!1s0x3142170fb2fcdf71:0xc83458659fdbcafc!8m2!3d16.0482254!4d108.2420661!10e9!16s%2Fg%2F11mkz22rhq?entry=ttu&g_ep=EgoyMDI1MTIwOS4wIKXMDSoASAFQAw%3D%3D" // Thay bằng số điện thoại thật
            target="_blank" // mở tab mới
            rel="noopener noreferrer" // an toàn cho security
            className="group flex flex-col items-center gap-3 transition-all duration-300 hover:scale-110"
          >
            <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-sm group-hover:bg-white/20 transition-colors">
              <MapIcon className="w-8 h-8" />
            </div>
            <span className="text-lg font-medium">Location</span>
          </Link>
        </div>

        {/* Bản quyền (tùy chọn) */}
        <div className="mt-12 pt-8 border-t border-white/10 text-center text-sm">
          © {new Date().getFullYear()} Your Company. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
