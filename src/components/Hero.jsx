"use client";

export default function HeroSection() {
  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source
          src="https://cdn.sanity.io/files/uqxwe2qj/production/acb3cdaddddd9a53c21e3b65d9ee71ce8985d157.mp4"
          type="video/mp4"
        />
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Headline */}
      <div className="relative z-10 font-ethereal text-center max-w-7xl mx-auto px-6 flex flex-col justify-center h-full text-white space-y-4">
        {["All Your Hospitality Needs, ", "One Global Source"].map((line, i) => (
          <h1
            key={i}
            className="text-5xl md:text-8xl font-semibold capitalize tracking-wide"
            style={{ fontFamily: "Ethereal" }}
          >
            {line}
          </h1>
        ))}

        <p className="capitalize text-2xl">
          a turnkey solution for your complex hospitality needs
        </p>
      </div>

      {/* Scroll-down Indicator */}
      <div className="absolute md:bottom-10 bottom-16 md:left-1/2 left-[50%] animate-bounce transition-all ease-in-out duration-1000 z-20">
        <div className="w-12 h-12 rounded-full border border-white flex items-center justify-center">
          <span className="text-2xl text-white">↓</span>
        </div>
      </div>
    </div>
  );
}
