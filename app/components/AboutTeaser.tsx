import Image from "next/image";
import Link from "next/link";
import { site } from "@/app/data/site";
import { socialIcons } from "./socialIcons";

const AboutTeaser: React.FC = () => {
  return (
    <section className="bg-[#f5f5f5] py-12 px-4 sm:py-16 sm:px-6">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
        <div className="text-center lg:text-left">
          <div>
            <p className="text-[#021B2C] uppercase tracking-[0.2em] sm:tracking-[0.3em] font-bold mb-4 text-sm sm:text-base">
              Why I Write
            </p>
            <h1 className="text-3xl sm:text-4xl font-semibold leading-tight text-gray-900">
              Understanding Yesterday. Questioning Today. Thinking About
              Tomorrow.
            </h1>
          </div>

          <p className="mt-6 sm:mt-8 text-gray-800 text-sm sm:text-md leading-relaxed max-w-xl mx-auto lg:mx-0">
            History is not merely a record of events; it is an opportunity to
            understand the decisions, institutions, and circumstances that shape
            societies. Politics is not simply the pursuit of power; it is also
            about governance, accountability, representation, and the
            responsibilities of institutions towards citizens.
          </p>

          <Link href="/about">
            {" "}
            <button
              className="mt-8 sm:mt-10 inline-flex items-center gap-3 bg-[#021B2C] hover:bg-[#021B2C]/80 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-2xl font-semibold transition mx-auto lg:mx-0"
              type="button"
            >
              About me{" "}
            </button>
          </Link>
        </div>
        <div className="flex  flex-col justify-center items-center mt-16 sm:mt-20 lg:mt-0">
          <div className="w-full relative ">
            <div className="w-full max-w-[350px] sm:max-w-[400px] md:max-w-[450px] aspect-[4/5]  md:h-[500px] bg-[#021B2C] rounded-[20px]" />
            <Image
              src={site.photo}
              alt="Portrait of Tayyab Awan"
              width={896}
              height={1152}
              className="absolute bottom-[2px] h-[60%] w-full max-w-[880px] object-contain object-bottom sm:h-[500px] sm:w-[450px] rounded-[20px]"
              sizes="450px"
            />
            <div className="sm:hidden  absolute top-6 md:bottom-1  md:top-40 left-42 -translate-x-1/2 sm:left-20 sm:translate-x-0  sm:top-1/2 sm:-translate-y-1/2 bg-white rounded-[24px] sm:rounded-[30px] border-white shadow-4xl p-5 sm:p-8 w-[68%] sm:w-[300px]">
              <h3 className="text-lg sm:text-xl font-bold text-black">
                Tayyab Awan
              </h3>
              <p className="text-gray-800 mt-2 text-xs">Columnist &amp; Political Analyst</p>
            </div>
          </div>
          <div className="flex gap-4 m-4">
            {socialIcons.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.alt}
                className="w-9 h-8 md:w-10 md:h-10 hover:text-gray-600 text-[#021B2C] hover:bg-[#021B2C] transition-colors rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutTeaser;
