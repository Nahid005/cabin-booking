import Image from "next/image";
import logo from "@/public/logo.png"

function Logo() {
  return (
    <a href="/" className="flex items-center gap-4 z-10">
      <Image 
        src={logo} 
        width="60" 
        height="60" 
        quality={80}
        alt="The Wild Oasis logo" 
      />
      <span className="text-xl font-semibold text-primary-100">
        Cabin Booking
      </span>
    </a>
  );
}

export default Logo;
