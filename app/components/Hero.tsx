import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { site } from "@/app/data/site";
import { socialIcons } from "./socialIcons";

const Hero = () => {
  return (
    <div className="">
      <div className="rounded-3xl bg-[#021B2C] text-white font-sans overflow-hidden relative ">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-10 pointer-events-none hidden md:block">
          <svg width="600" height="700" viewBox="0 0 600 700" fill="none">
            <path
              d="M100 650V100L300 400L500 100V650"
              stroke="white"
              strokeWidth="80"
              fill="none"
            />
          </svg>
        </div>

        <main className="relative z-10 max-w-7xl mx-auto flex flex-col-reverse lg:flex-row items-center px-4 sm:px-6 lg:px-8 pt-18 pb-20 gap-10">
          <div className="flex-1  max-w-2xl w-full text-center lg:text-left">
            <div className="hidden md:flex flex-col ">
              <p className=" text-md font-bold tracking-[0.2em] mb-6 uppercase">
                Hi, I{`'`}m
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight mb-6">
                TAYYAB 
                <br />
                AWAN
              </h1>
            </div>
            <p className="text-sm sm:text-base text-gray-200 mb-10 mt-5 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Exploring the past, questioning the present, and examining the
              possibilities of the future. Through historical research and
              political analysis, I write about the institutions, ideas,
              decisions, and developments that shape Pakistan and the
              international community. My objective is to contribute to
              informed public discourse through thoughtful, research-oriented,
              and analytical writing.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-4">
              <Link href="/archive">
                {" "}
                <button className="w-full sm:w-auto flex items-center border-2 border-white/30 justify-center gap-3  px-6 py-4 rounded-xl font-bold transition transform duration-300 hover:-translate-y-1">
                  Read My Columns{" "}
                  <ArrowRight className="h-5 w-5" />
                </button>
              </Link>
              <Link href="/contact-us">
                <button className="w-full sm:w-auto flex items-center bg-white text-black justify-center gap-3  px-6 py-4 rounded-xl font-semibold transition transform duration-300 hover:-translate-y-1">
                  Quick Contact
                </button>
              </Link>
            </div>
          </div>

          <div className="flex-1 relative flex justify-center lg:justify-end items-end w-full">
            
            <div className="  relative w-full max-w-[450px]">
              <div className="flex flex-col text-center p-1 md:hidden">
                <p className="text-md font-bold tracking-[0.2em] mb-2 uppercase">
                  Hi, I{`'`}m Tayyab Awan
                </p>

                <h1 className="text-3xl sm:text-5xl lg:text-7xl font-bold leading-tight mb-8">
                 COLUMNIST AND
                  <br />
                  POLITICAL ANALYST
                </h1>
              </div>
              <img
                src={site.photo}
                alt="Portrait of Tayyab Awan"
                className="w-full h-[450px] sm:h-[480px] lg:h-[550px] object-cover object-top rounded-2xl"
                style={{
                  maskImage:
                    "linear-gradient(to bottom, black 80%, transparent 100%)",
                  WebkitMaskImage:
                    "linear-gradient(to bottom, black 80%, transparent 100%)",
                }}
              />

              <div className="absolute -bottom-10 sm:-bottom-4 right-0 md:right-22 left-0 sm:left-auto mx-auto sm:mx-0 bg-white text-gray-900 p-3 sm:p-4 rounded-2xl shadow-2xl w-[80%] sm:w-60">
                <h3 className="text-xl font-bold mb-2">Tayyab Awan</h3>
                <p className="text-gray-600 text-sm mb-3">
                  Columnist &amp; Political Analyst
                </p>
                <div className="flex items-center gap-3 w-full">
                  {socialIcons.map((social) => (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.alt}
                      className="w-9 h-8 md:w-10 md:h-10 rounded-full border border-gray-300 text-gray-700 flex items-center justify-center hover:bg-gray-100 transition"
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Hero;
