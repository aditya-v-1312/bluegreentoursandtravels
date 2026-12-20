import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-white text-[#0B1F44] flex flex-col">
      <Navbar />
      <div className="flex-1 flex flex-col items-center justify-center px-5 py-36 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#EEF4FA] text-[#0A328C] mb-5">
          <Compass size={32} />
        </span>
        <p className="font-sans text-xs font-bold uppercase tracking-[0.26em] text-[#147A0C] mb-2">
          Error 404
        </p>
        <h1 className="display-heading text-5xl text-[#0B1F44]">Off the map!</h1>
        <p className="mt-3 max-w-md font-sans text-sm text-[#4A5A75]">
          This route doesn&apos;t exist, but plenty of incredible destinations do. Let&apos;s get you back on course.
        </p>
        <Link href="/" className="btn-primary mt-8">
          Back to Home
        </Link>
      </div>
      <Footer />
    </main>
  );
}
