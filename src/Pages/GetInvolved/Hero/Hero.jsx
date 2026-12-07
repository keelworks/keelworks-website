import { Link } from "react-router-dom";
import { FaExternalLinkAlt } from "react-icons/fa";

const Hero = () => (
  <div className="w-screen lg:min-h-[800px] mt-[5rem] bg-white flex justify-center items-center font-Inter">
    <div className="w-full max-w-[3000px] h-full overflow-hidden relative bg-white flex justify-center items-start">
      <div className="flex items-start md:items-center justify-center flex-col xl:h-full w-full h-full mx-[1rem] md:mx-[2rem] lg:mx-[8rem]">
        {/* ────────────── Heading & Intro ────────────── */}
        <p className="text-[2rem] md:text-[3rem] lg:text-[3.5rem] font-bold text-[#2E2E2E] mb-[2rem] mt-[4rem] lg:mt-0 leading-[3.5rem] lg:leading-[4rem]">
          Get Involved
        </p>

        <p className="text-[#646464] font-bold text-[2rem] md:text-[2.5rem] md:mt-10 md:text-center leading-[3.5rem]">
          Together, WE can do <span className="text-primary500">ANYTHING</span>
        </p>

        <div className="text-[1rem] md:text-[1.75rem] text-[#646464] md:text-center leading-[1.6] my-8 md:my-[3.5rem] lg:my-8">
          <p>
            KeelWorks is committed to helping individuals achieve sustainable
            employment. The KeelMaster program is our most ambitious program
            yet, designed to engage participants without any skills or technical
            knowledge.
          </p>
          <br />
          <p>Our program is taking shape—join us in making a difference!</p>
        </div>

        {/* ────────────── 4-Column CTA List ────────────── */}
        <div className="xl:mt-[40px] mx-auto grid w-full max-w-[1100px] grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-0 mb-[4rem] lg:mb-0">
          {/* 01 ─ Donation */}
          <div className="relative px-4 py-4 lg:px-6 lg:py-2">
            <h1 className="text-[2rem] md:text-[2.5rem] font-bold text-[#646464]">
              01
            </h1>
            <p className="text-[1rem] text-[#646464]">Making a donation</p>

            <button
              onClick={() =>
                window.open(
                  "https://www.every.org/keelworks-foundation?utm_campaign=donate-link&method=card%2Cbank%2Cpaypal%2Cpay%2Cvenmo%2Cgift%2Cstocks%2Cdaf#/donate",
                  "_blank",
                )
              }
              aria-label="Explore options for making a donation"
              className="flex items-center mt-2 font-bold text-[1rem] hover:underline focus:underline text-[#006699]"
            >
              Explore Now
            </button>

            <div className="absolute top-0 right-0 h-full w-px bg-[#A5A5A5] hidden lg:block" />
          </div>

          {/* 02 ─ Volunteer / Careers */}
          <div className="relative px-4 py-4 lg:px-6 lg:py-2">
            <h1 className="text-[2rem] md:text-[2.5rem] font-bold text-[#646464]">
              02
            </h1>
            <p className="text-[1rem] text-[#646464]">Become a volunteer</p>

            <Link
              to="/getinvolved#opportunities"
              className="flex items-center mt-2 font-bold text-[1rem] hover:underline focus:underline text-[#006699]"
            >
              Explore Now
            </Link>

            <div className="absolute top-0 right-0 h-full w-px bg-[#A5A5A5] hidden lg:block" />
          </div>

          {/* 03 ─ Encourage others */}
          <div className="relative px-4 py-4 lg:px-6 lg:py-2">
            <h1 className="text-[2rem] md:text-[2.5rem] font-bold text-[#646464]">
              03
            </h1>
            <p className="text-[1rem] text-[#646464]">
              Encourage others to donate
            </p>
            <p className="text-[1rem] text-[#646464]">or volunteer</p>

            <div className="absolute top-0 right-0 h-full w-px bg-[#A5A5A5] hidden lg:block" />
          </div>

          {/* 04 ─ Current Campaign */}
          <div className="relative bg-[#FFF9E8] px-4 py-4 lg:px-6 lg:py-2">
            <h1 className="text-[2rem] md:text-[2.5rem] font-bold text-[#646464]">
              04
            </h1>
            <p className="flex items-center gap-2 text-[1rem] text-[#646464]">
              Current Campaign
              <span className="rounded bg-[#B73535] px-1.5 py-0.5 text-xs font-bold leading-tight text-white">
                New
              </span>
            </p>
            <a
              href="https://drive.google.com/file/d/1jVazuRQbGDJ112nxQw-tpTYGhe7bpRhP/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Explore the current campaign (opens in a new tab)"
              className="flex items-center gap-2 mt-2 font-bold text-[1rem] hover:underline focus:underline text-[#006699]"
            >
              Explore Now
              <FaExternalLinkAlt aria-hidden="true" className="text-xs" />
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default Hero;
