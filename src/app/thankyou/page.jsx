import Cards from "@/components/Cards";
import Link from "next/link";

export default function ThankYouPage() {
  return (
    <div className="min-h-screen pt-10 flex flex-col items-center justify-center text-center text-black px-4">
      <div className="max-w-2xl space-y-4 py-10">
        <h1 className="text-4xl md:text-6xl capitalize font-semibold">
          Thanks for <br /> contacting us
        </h1>
        <p className="text-md md:text-lg">
          We’ve received your message. You’ll hear from our team soon.
        </p>

         <Link href='/' className="bg-[#FF9D31] cursor-pointer hover:bg-[#e8891d] text-white px-5 py-2 rounded-full text-sm font-medium transition-all">
              Go back to Homepage
            </Link>
      </div>

      {/* Optional - Related Section or Grid */}
      <div className="bg-white w-full">
        <Cards />
      </div>
    </div>
  );
}
