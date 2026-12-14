import Volunteer1 from "../../../assets/images/About-Us/Thomas1.jpg";
import Volunteer2 from "../../../assets/images/About-Us/Aruna-G.jpg";
import Volunteer3 from "../../../assets/images/About-Us/Jing-M.jpg";
import Volunteer4 from "../../../assets/images/About-Us/Ibrahima-D.jpg";
import Volunteer5 from "../../../assets/images/About-Us/Abdul-K.jpg";
import RobKing from "../../../assets/images/About-Us/Rob-King.png";
import ThereseCagle from "../../../assets/images/About-Us/Therese-Cagle.jpeg";
import IldephonseMalumalu from "../../../assets/images/About-Us/Ildephonse-Malumalu.png";

import { useState } from "react";
import { FaLinkedinIn } from "react-icons/fa";
import { IoIosArrowDown } from "react-icons/io";
import { IoLocationOutline } from "react-icons/io5";
import ImageFrame from "../../../Components/ImageFrame/ImageFrame";

const BIO_PREVIEW_WORDS = 40;

const volunteers = [
  {
    id: 1,
    name: "Thomas Garrod",
    jobTitle: "Executive Director/CLO",
    location: "Oak Harbor, USA",
    image: Volunteer1,
    content1:
      "Thomas is the founding member of the board. With 25 years experience supporting organizations like Boeing, Intel, IBM, GE Digital, Humana and several others, formed the foundation vision and authored the KeelMaster and SailSpreader programs at KeelWorks. He established the core competencies curriculum for the KeelMaster program. Through this time, Thomas has shepherded hundreds of individuals across the globe from unemployment to sustaining careers.\n\nThomas founded KeelWorks in 2008 applying his dream to enable upward mobility – especially for the economically disadvantaged and for abject failures - like himself. His vision is born of his own experience as a high school dropout with seven children before he was 29. He holds a bachelor's degree in Legal Administration in addition to a master's degree in Education for Instructional design and has 14 grandchildren.\n\nThomas is also an organizational development consultant supporting learning programs for organizational enhancement and employee engagement.",
    socialMediaLinks: {
      linkedin: "https://www.linkedin.com/in/thomasgarrod/",
    },
  },
  {
    id: 2,
    name: "Aruna Ghildiyal",
    jobTitle: "Grant Acquisition Lead",
    location: "San Carlos, USA",
    image: Volunteer2,
    content1:
      "Aruna is the Grant Acquisition Lead at Keelworks Foundation, bringing over 20 years of leadership experience in process improvement, compliance, and quality management across Cleantech, Semiconductors, and Automotive industries. She is a certified Corporate Lead Auditor and Internal Audit Trainer for ISO 9001:2015 and ISO 14001:2015, with expertise in ISO 26262, and holds Lean Six Sigma Green Belt certification from Purdue University.\n\nAt Keelworks, Aruna drives the end-to-end grant process by identifying opportunities, conducting data-driven research, aligning proposals with funder priorities, and preparing compelling applications with compliance artifacts.\n\nWith advanced degrees from the Indian Institutes of Technology (IITs) in Solid State Materials and Physics, Aruna combines technical rigor with project management expertise. Known for her collaborative approach and ability to deliver results in multi-ethnic, cross-functional environments, she is dedicated to advancing Keelworks’ mission through strategic partnerships and grant success.",
    socialMediaLinks: {
      linkedin: "https://www.linkedin.com/in/aruna-gairola-ghildiyal-8660543/",
    },
  },
  {
    id: 3,
    name: "Jing Ma",
    jobTitle: "Instructional Designer",
    location: "San Francisco, USA",
    image: Volunteer3,
    content1:
      "Jing Ma is a native of mainland China with a decade working in the Chinese private educational technology industry. She played a leading role at a Chinese-American start-up raising capital from angel investors and venture capitalists.\n\nJing shares the KeelWorks mission to bring everyone to the table of plenty. She has shown a desire to help the foundation in many ways. She is personally interested in exploring how finance and technology can bring disruptive innovation to education. Her entrepreneurial spirit is especially welcome to KeelWorks.\n\nJing is an instructional designer and has supported KeelWorks instructional design for the past two years. She has been active in KeelWorks fundraising and has led a Chinese team of volunteers/interns at KeelWorks. Jing earned her Master of Science degree in Education, with a focus on Technology Leadership from California State University, East Bay, and her Bachelor of Science degree in Business Administration from Tianjin Cheng Jian University in China.",
    socialMediaLinks: {
      linkedin: "https://www.linkedin.com/in/jing-ma-001",
    },
  },
  {
    id: 4,
    name: "Ibrahima Dieng",
    jobTitle: "Instructional Designer",
    location: "Dakar, Senegal",
    image: Volunteer4,
    content1:
      "Ibrahima Dieng is from Senegal and currently lives in Dakar. He spent the past 15 years supporting women's rights and addressing the needs of orphan boys. He shares the KeelWorks vision of a world where everyone shares a place at the table of plenty. Having known Thomas for several years and admired his foundation, he’s honored to support this foundation's extremely important mission.\n\n“I believe in the foundation mission and I am hopeful that by helping KeelWorks, I can help my people.”",
    socialMediaLinks: {
      linkedin: "https://www.linkedin.com/in/ibrahima-d-9abb8921/",
    },
  },
  {
    id: 5,
    name: "Abdul Kidwai",
    jobTitle: "Head of Finance",
    location: "New York, USA",
    image: Volunteer5,
    content1:
      "Abdul Kidwai is a finance and investment professional currently serving as Head of Finance at KeelWorks Foundation, where he leads the organization's finance function across budgeting, forecasting, financial reporting, and investment strategy. His trajectory at KeelWorks reflects a natural progression from financial analysis and tax advisory work into a broader FP&A leadership role overseeing cash flow modeling, working capital management, and executive reporting.\n\nPrior to this, Abdul spent eight years at EY Kuwait within Business Advisory and Tax, advising multinational clients across financial services, energy, telecom, oil & gas, amongst others on cross-border transactions, restructurings, capital allocation, and regulatory compliance — supporting complex M&A and divestiture engagements. Alongside his role at KeelWorks, he works as an Investment Research Analyst at Helix Earth, conducting equity research, building valuation models, and authoring investment reports across a range of sectors.\n\nAbdul holds an MBA in Investment Management and Business Analytics from Pace University's Lubin School of Business, and a Bachelor of Commerce with Honours in Finance and Investment from Christ University, India.",
    socialMediaLinks: {
      linkedin: "https://www.linkedin.com/in/abdul-kidwai-1602b988/",
    },
  },
  {
    id: 6,
    name: "Rob King",
    jobTitle: "Fractional Human Resources Director",
    location: "Indiana, USA",
    image: RobKing,
    content1:
      "Rob King is an Indiana-based certified Human Resources practitioner and leadership coach with more than two decades of experience spanning healthcare administration, enterprise HR technology, and strategic partner ecosystems. He serves as a Fractional Human Resources Director for KeelWorks and works full time as Director of Partner Engagement (Core HR, Payroll, and AI Technology) at SpinifexIT. He is also the Founder and Owner of Coach Onward, LLC, a solution-focused coaching practice.\n\nRob holds an MS in Human Resources Development from Indiana State University, alongside SPHR, ICF ACC, Erickson Solution-Focused Coaching, Qualtrics EX Architect, and Google AI credentials.\n\nBorn and raised in Indiana, Rob has been married for 33 years and is a proud father of four children and two dogs. Outside of work, he enjoys tackling family house renovation projects, playing the drums, and experimenting with starter-level vibe-coding.",
    socialMediaLinks: {
      linkedin: "https://www.linkedin.com/in/robgking/",
    },
  },
  {
    id: 7,
    name: 'Therese "TJ" Cagle',
    jobTitle: "Director of Fundraising | AFP Member",
    location: "Quad Cities, USA",
    image: ThereseCagle,
    content1:
      "Therese \"TJ\" Cagle brings more than 15 years of experience in instructional design and Learning Management System (LMS) support, along with two years in administration and organizational operations. Her experience spans healthcare, including emergency registration, insurance verification, and physician liaison training. While serving as a Senior Technical Support Analyst and Knowledge Base Coordinator at CSC, she raised two children. Most recently, she managed training schedules and apprentice on-the-job training tracking on the Convergence LMS for Arconic. Working across so many departments helps her see the whole organization and spot where processes stall.\n\nTJ joined the KeelWorks Board in July 2026 and leads the Foundation's fundraising as Director of Fundraising. She guides funding governance and impact metrics across 20 active initiatives and is building a WIOA/PIRL-aligned grant pipeline, a Salesforce Grant Tracker, and an Alumni Care database. She also helped launch The Maiden Voyage, KeelWorks' first alumni giving campaign, in support of the Kakuma KeelMaster program. Earlier, as an Instructional Design Specialist, she built Open edX quality workflows and onboarding. She is spearheading Foundation-wide certificate programs, supporting the redesign of the current website for funder readiness, and initiating the first Grant Acquisitions PM Training programs that share team metrics aligned with global and national standards. She was named Associate of the Month in July 2026.\n\nHer design work applies Universal Design for Learning, accessibility standards, and trauma-informed practice to reach underserved learners, including programs in Kenya, with interest in other locations.\n\nTJ holds a Master of Science in Instructional Design and Technology (4.0 GPA) and a Post-Baccalaureate Certificate in Workforce Learning and Performance from Western Illinois University. She is a member of AFP Quad Cities and lives in the Quad Cities.",
    socialMediaLinks: {
      linkedin: "https://www.linkedin.com/in/therese-cagle-4101sbd7891/",
    },
  },
  {
    id: 8,
    name: "Ildephonse Malumalu",
    jobTitle: "Kenya Coordinator, KeelWorks",
    location: "Kakuma, Kenya",
    image: IldephonseMalumalu,
    content1:
      "Ildephonse Malumalu is the Founder of Humanity Action for Resilience (HAR), a refugee-led and community-based organization working to strengthen opportunities for refugees and host communities in Kenya through education, livelihoods, and health initiatives. As a Congolese national who has lived in Kenya as a refugee since 2016, his personal journey has shaped his commitment to humanitarian action, community empowerment, and creating opportunities for people to build better futures.\n\nHe also serves as KeelWorks' Program Director and Kenya Site Coordinator, supporting the coordination and implementation of initiatives that promote learning, skills development, and community participation.\n\nIldephonse's professional experience in Kenya includes working with the Lutheran World Federation (LWF), where he served in social work and community development, gaining practical experience in supporting vulnerable individuals and strengthening community-based initiatives.\n\nAcademically, he holds a Diploma in Education from the Democratic Republic of the Congo and in International Organization Management from the University of Geneva. He also completed KeelWorks' Grant Acquisition Training on 21 August 2026.\n\nHe is committed to building inclusive and sustainable initiatives, fostering meaningful partnerships, and ensuring that refugees and host communities in Kakuma, Kenya have access to opportunities that enable them to learn, develop their skills, and become active contributors to their communities.",
  },
];

const Members = () => {
  const [expandedMembers, setExpandedMembers] = useState({});

  return (
    <div className="w-screen flex justify-center md:items-center flex-col">
      <div className="max-w-[3000px] text-[2rem] leading-[2.5rem] md:text-[3.5rem] md:leading-[4rem] lg:text-[4rem] lg:leading-[4.5rem] font-bold text-[#2E2E2E] mb-[4rem] mt-[4rem] mx-[1rem]">
        Current Board Members
      </div>
      <div className="max-w-[1050px] h-full flex flex-col items-center justify-center gap-[2rem] mx-[1rem] md:mx-[2rem] lg:mx-[8rem]">
        {volunteers.map((volunteer, index) => {
          const words = volunteer.content1.trim().split(/\s+/);
          const isExpandable = words.length > BIO_PREVIEW_WORDS;
          const isExpanded = Boolean(expandedMembers[volunteer.id]);
          const bio = isExpanded
            ? volunteer.content1
            : `${words.slice(0, BIO_PREVIEW_WORDS).join(" ")}${
                isExpandable ? "…" : ""
              }`;

          return (
            <div
              key={volunteer.id}
              className={`w-full flex flex-col justify-center lg:justify-between items-end mb-[4rem] ${
                index % 2 === 0
                  ? "md:flex md:flex-row-reverse md:items-start"
                  : "md:flex md:flex-row md:items-start"
              } gap-[4rem]`}
            >
              <ImageFrame
                image={volunteer.image}
                name={volunteer.name}
                index={index}
              />
              <div className="flex flex-col gap-[1rem] w-full md:w-[45%] max-w-[500px] mt-[1.5rem]">
                <h6 className="font-bold text-[2.5rem] leading-8">
                  {volunteer.name}
                </h6>
                <h6 className="text-1 leading-8">{volunteer.jobTitle}</h6>
                <div className="flex gap-2">
                  <IoLocationOutline color="#212121" size={25} />
                  <h6 className="text-1 leading-8">{volunteer.location}</h6>
                </div>
                {/* *************** Social Media Links ****************** */}
                {volunteer.socialMediaLinks?.linkedin && (
                  <div className="flex gap-4">
                    <a
                      href={volunteer.socialMediaLinks.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="w-10 h-10 flex items-center justify-center border-2 border-black rounded-full "
                    >
                      <FaLinkedinIn />
                    </a>
                  </div>
                )}
                <p
                  id={`member-bio-${volunteer.id}`}
                  className="text-[1rem] whitespace-pre-line"
                >
                  {bio}
                </p>
                {isExpandable && (
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={`member-bio-${volunteer.id}`}
                    onClick={() =>
                      setExpandedMembers((current) => ({
                        ...current,
                        [volunteer.id]: !current[volunteer.id],
                      }))
                    }
                    className="flex items-center gap-2 self-start font-semibold text-[#006699] hover:underline"
                  >
                    {isExpanded ? "Read less" : "Read more"}
                    <IoIosArrowDown
                      aria-hidden="true"
                      className={`transition-transform duration-200 ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Members;
