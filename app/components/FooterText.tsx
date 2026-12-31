import { site } from "@/app/data/site";

const FooterText = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1c1c1c] text-white px-4 sm:px-6 py-6 text-[14px] sm:text-[16px] leading-6">
      <div>
        <hr className="border-gray-700 my-6 sm:my-10" />
        <p className="text-sm">
          Tayyab Awan is a columnist, political affairs writer, and academic
          professional holding dual Master&apos;s degrees in History and
          Political Science from the University of Sargodha. His writings
          explore Pakistan&apos;s political history, constitutional development,
          democracy, governance, public administration, economic challenges, and
          international relations.
        </p>

        <p className="mt-6 text-sm">
          With 3.5 years of teaching experience and an extensive portfolio of
          analytical columns and essays, he is committed to promoting critical
          thinking, historical understanding, and informed public discourse.
        </p>
        <p className="mt-6">© {currentYear} {site.name}. All rights reserved.</p>
      </div>

    </footer>
  );
};

export default FooterText;
