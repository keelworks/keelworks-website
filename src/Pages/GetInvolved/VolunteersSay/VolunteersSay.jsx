import { useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

import Volunteer1 from "../../../assets/images/Get-Involved/Volunteer1.jpg";
import Volunteer2 from "../../../assets/images/Get-Involved/Volunteer2.png";
import Volunteer3 from "../../../assets/images/Get-Involved/Eric.png";
import Volunteer4 from "../../../assets/images/Get-Involved/Madelyn.png";
import Volunteer5 from "../../../assets/images/Get-Involved/Likith.png";
import Volunteer6 from "../../../assets/images/Get-Involved/Thota-S.png";
import Volunteer7 from "../../../assets/images/Get-Involved/Fredi-S.png";

const volunteers = [
  {
    id: 1,
    name: "Sky",
    lastName: "Tomlinson",
    image: Volunteer1,
    content1:
      '“The KeelWorks program provided me with the necessary experience and guidance for my MS in Instructional Design Technology, enabling significant career growth through the creation of valuable portfolio components and practical skills I apply daily. Embracing their motto, "Learning to Live, Living to Learn," I continue to evolve in my craft, cherishing the direction and comprehensive growth attained from the program.”',
    signatureLine1: "With Undying Gratitude,",
    signatureLine2: "Kathryn “Sky” Tomlinson",
  },
  {
    id: 2,
    name: "Jonathan",
    lastName: "Jonathan Stanciu",
    image: Volunteer2,
    content1:
      "“I was in the last semester of my Master’s Program (M.A. Educational Technology) at Northern Arizona University. I knew I had to have a job after graduation, and that work in instructional design required experience. I needed help with design tools such as Captivate, Storyline, and Photoshop. I needed to be able to show samples of my work.”",
    content2:
      "KeelWorks gave my resume legitimate experience. I learned to storyboard and build projects in Captivate using assets created in Photoshop and Audition. This experience was a boost to my confidence. More than creating work samples, I could now talk through instructional design tools and their features to prove my mastery. The Executive Director spoke to prospective employers, helped me with my resume, and advised me on the interview.",
    content3:
      "I am a Senior Program Manager at Amazon. My success is the product of several career steps, all of which began with my practice in instructional design - and that started with KeelWorks. I am grateful for KeelWorks and continue to lend my full support to the foundation”.",
    signatureLine1: "With Gratitude,",
    signatureLine2: "Jonathan Stanciu",
  },
  {
    id: 3,
    name: "Eric",
    lastName: "Halterman",
    image: Volunteer3,
    content1:
      "“I have been trying to transition out of the classroom and into instructional design for a while now, and I was fortunate enough to find this internship opportunity. From the moment I joined, I was given valuable resources to help guide not only my processes, but also my thinking. On top of that, Thomas has been extremely helpful in guiding me in the right direction. At first, I was just trying to teach myself tools like Articulate and Camtasia. Really, I was just wasting my time. This volunteer opportunity is giving me valuable, practical, experience in creating courses and applying ID theory. The plus side is that the mission of this organization is admirable and something that will really help people who participate in our courses. I am extremely grateful to be part of this organization, and I would encourage others to join.”",
    signatureLine1: "With Gratitude,",
    signatureLine2: "Eric Halterman",
  },
  {
    id: 4,
    name: "Madelyn",
    lastName: "Banahane",
    image: Volunteer4,
    content1:
      "“As someone new to the organization, I feel that KeelWorks is a great organization to start a professional journey while also contributing to a great cause and learning the ropes. The director is accessible, easy to work with and encouraging as you learn how to contribute to the organization. Getting experience, networking with a team and gaining life long colleagues are all benefits of working with KeelWorks.”",
    signatureLine1: "With Gratitude,",
    signatureLine2: "Madelyn Banahane",
  },
  {
    id: 5,
    name: "Likith",
    lastName: "Prathima",
    image: Volunteer5,
    content1:
      "“I've been eager to transition from teaching to instructional design for quite some time, and I was fortunate to find this internship opportunity. From the moment I joined, I received valuable resources that have guided both my processes and my thinking. Additionally, Thomas has been incredibly helpful in steering me in the right direction. Initially, I was trying to teach myself tools like Articulate and Camtasia, but I realized I was just wasting my time. This volunteer opportunity provides me with practical experience in creating courses and applying instructional design theory. On top of that, the mission of this organization is admirable and genuinely helps those who participate in our courses. I'm extremely grateful to be a part of this organization and would highly encourage others to get involved.”",
    signatureLine1: "With Gratitude,",
    signatureLine2: "Likith Prathima",
  },
  {
    id: 6,
    name: "Thota",
    lastName: "Sahaja",
    image: Volunteer6,
    content1:
      "“I would highly recommend Keelworks to a friend or colleague. It’s a great organization to start your professional journey, offering a supportive environment where you can learn and contribute to meaningful causes. The Keelworks team encourages growth within the role, making it a great place for gaining experience and developing long-term relationships”",
    signatureLine1: "With Gratitude,",
    signatureLine2: "Thota Sahaja",
  },
  {
    id: 7,
    name: "Fredimanuel",
    lastName: "Seshie",
    image: Volunteer7,
    content1:
      "“As a high school student, my experience with KeelWorks has been invaluable in introducing me to the professional world and helping me acquire skills that I wouldn't have gained otherwise. KeelWorks provides an environment where you can develop your professional abilities, take on leadership roles, and grow as a person. If you are considering volunteering at KeelWorks, it is crucial that you leverage this opportunity and take leadership at KeelWorks. By doing so, you can demonstrate the impact you've made not only on the development of KeelWorks, but also on advancing its mission.”",
    signatureLine1: "With Gratitude,",
    signatureLine2: "Fredimanuel Seshie",
  },
];

const orderedVolunteers = [
  volunteers.find((volunteer) => volunteer.name === "Fredimanuel"),
  ...volunteers.filter((volunteer) => volunteer.name !== "Fredimanuel"),
];

const VolunteersSay = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const volunteer = orderedVolunteers[activeIndex];
  const testimonialParagraphs = [
    volunteer.content1,
    volunteer.content2,
    volunteer.content3,
  ].filter(Boolean);

  const showVolunteer = (index) => {
    setActiveIndex(
      (index + orderedVolunteers.length) % orderedVolunteers.length,
    );
  };

  return (
    <section className="w-full bg-white px-6 pb-16 pt-12">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-8 mt-0 text-3xl font-bold text-[#2E2E2E] md:mb-16 md:text-5xl">
          What Our Volunteers Say
        </h2>

        <div className="rounded-2xl border border-grey300 bg-[#FBFCFD] p-5 md:p-8">
          <div
            className="grid items-center gap-8 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-12"
            aria-live="polite"
          >
            <div className="relative mx-auto w-full max-w-[340px] md:mx-0">
              <div className="absolute inset-0 translate-x-3 translate-y-3 bg-primary500" />
              <img
                src={volunteer.image}
                alt={`${volunteer.name} ${volunteer.lastName}`}
                className="relative aspect-[4/5] w-full object-cover"
              />
            </div>

            <div>
              <h3 className="mb-5 text-3xl font-bold text-[#2E2E2E] md:text-4xl">
                Meet {volunteer.name}
              </h3>
              <blockquote className="space-y-4 text-lg leading-relaxed text-[#555555]">
                {testimonialParagraphs.map((paragraph, index) => (
                  <p key={`${volunteer.id}-paragraph-${index}`}>{paragraph}</p>
                ))}
              </blockquote>
              <p className="mt-6 text-base text-[#555555]">
                {volunteer.signatureLine1}
              </p>
              <p className="mt-1 text-lg font-semibold text-[#2E2E2E]">
                {volunteer.signatureLine2}
              </p>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-grey300 pt-5">
            <div
              role="group"
              aria-label="Choose a volunteer testimonial"
              className="flex items-center gap-2"
            >
              {orderedVolunteers.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => showVolunteer(index)}
                  aria-label={`Show ${item.name}'s testimonial`}
                  aria-pressed={index === activeIndex}
                  className={`h-2.5 rounded-full transition-all ${
                    index === activeIndex
                      ? "w-8 bg-primary500"
                      : "w-2.5 bg-grey400 hover:bg-primary400"
                  }`}
                />
              ))}
              <span className="ml-2 text-sm tabular-nums text-[#646464]">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(orderedVolunteers.length).padStart(2, "0")}
              </span>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => showVolunteer(activeIndex - 1)}
                aria-label="Previous volunteer testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-grey400 text-[#2E2E2E] transition hover:border-primary500 hover:text-primary500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary500"
              >
                <FaChevronLeft aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => showVolunteer(activeIndex + 1)}
                aria-label="Next volunteer testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-primary500 text-white transition hover:bg-primary400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary500"
              >
                <FaChevronRight aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VolunteersSay;
