import Image from "next/image";
import Link from "next/link";
import Container from "./Container";

export default function Navbar() {
  return (
    <nav className="bg-purple-400 h-20 flex items-center">
      <Container>
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/">
            <Image
              src="https://images.unsplash.com/photo-1616804087352-0d82fc0c37bf?q=80&w=2070&auto=format&fit=crop"
              alt="logo"
              width={60}
              height={50}
              className="rounded-full"
            />
          </Link>

          {/* Middle Menu */}
          <div className="flex gap-6 text-lg font-bold">
            <Link href="/">Home</Link>
            <Link href="/services">Service</Link>
            <Link href="/reviews">Reviews</Link>
            <Link href="/aboutUs">About Us</Link>
          </div>

          {/* Right Menu */}
          <Link
            href="/login"
            className="bg-white hover:bg-purple-800 hover:text-white text-purple-600 px-4 py-2 rounded-md transition"
          >
            Login
          </Link>
        </div>
      </Container>
    </nav>
  );
}
