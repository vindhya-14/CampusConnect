import SolarBackground from "@/components/SolarBackground";
import Link from "next/link";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-6 sm:px-8 lg:px-10 overflow-hidden bg-black">
      <SolarBackground />
      <div className="relative z-10 flex flex-col items-center justify-center text-center max-w-3xl">
        <h1 className="whitespace-nowrap text-2xl sm:text-3xl md:text-4xl font-semibold text-pink-100 mb-4 drop-shadow-md">
          One Platform. All Years. Every Resource.
        </h1>

        <p className="text-md sm:text-lg md:text-xl text-pink-200 mb-10 font-medium">
          Empowering Every Student.. <br className="hidden sm:block" />
          Share, Access, and Succeed Together.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/resources"
            className="px-6 py-3 text-base font-medium text-black bg-pink-200 rounded-xl shadow-md hover:bg-pink-300 transition duration-300 ease-in-out"
          >
            Explore Resources
          </Link>
          <Link
            href="/upload"
            className="px-6 py-3 text-base font-medium text-pink-100 border border-pink-200 rounded-xl shadow-md hover:bg-pink-100 hover:text-black transition duration-300 ease-in-out"
          >
            Upload Materials
          </Link>
        </div>
      </div>
    </div>
  );
}
