import { useState } from "react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { Link } from "react-router-dom";

const Footer = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  var master_url =
    "https://script.google.com/macros/s/AKfycbxKix0Bf8-1P3hjlO0l-A_NyLBje2WmcPGH_1iPbcN-RU73lrPI8ETOs6U5lUWUq3rE/exec";
  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsSubmitting(true);

    try {
      await fetch(master_url, {
        method: "POST",
        body: JSON.stringify({ firstName, lastName, email }),
        mode: "no-cors",
      });
    } catch (error) {
      console.error("Newsletter submission request failed.", error);
    } finally {
      setFirstName("");
      setLastName("");
      setEmail("");
      setIsSubmitting(false);
      alert("Your request was sent successfully! Thank you.");
    }
  };

  return (
    <footer className="bg-black text-white grid grid-cols-1 place-items-center">
      <div className="w-full max-w-[3000px]">
        <div className="grid grid-cols-1 md:grid-cols-2 md:order-1 place-items-start md:place-items-end gap-8 py-6 md:py-10 mx-[1rem] md:mx-[2rem] lg:mx-[8rem]">
          <div className="h-full w-full flex flex-col justify-start md:place-self-start gap-5">
            <div>
              <h1 className="mb-2 text-xl font-semibold">Let's Connect!</h1>
              <p className="mt-3">Get inspiring stories in your inbox</p>
              <form className="space-y-4 mt-2" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <input
                      type="text"
                      id="newsletter-first-name"
                      placeholder="First Name"
                      maxLength={50}
                      className="w-full px-3 py-3 text-fontPrimary font-normal bg-gray-200 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-gray-500 focus:border-gray-500 sm:text-sm placeholder:italic placeholder:text-gray-500"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      id="newsletter-last-name"
                      placeholder="Last Name"
                      maxLength={50}
                      className="w-full px-3 py-3 text-fontPrimary font-normal bg-gray-200 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-gray-500 focus:border-gray-500 sm:text-sm placeholder:italic placeholder:text-gray-500"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div>
                  <input
                    type="email"
                    id="email"
                    placeholder="Email Address"
                    maxLength={254}
                    className="w-full px-3 py-3 text-fontPrimary font-normal bg-gray-200 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-gray-500 focus:border-gray-500 sm:text-sm placeholder:italic placeholder:text-gray-500"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="flex justify-start">
                  <button
                    className="w-[156px] h-[47px] text-white bg-[#825E8B] rounded-full hover:bg-[#825E8B]/80 transition duration-[300ms] ease-linear text-[1rem] font-semibold"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Submitting..." : "Subscribe"}
                  </button>
                </div>
              </form>

              {/* <a
                href="mailto:info@keelworks.com"
                className="hover:text-gray-500 text-xl italic"
              >
                info@keelworks.com
              </a> */}
              <p className="text-[0.8rem] mt-3">KeelWorks Foundation © 2025.</p>
              <p className="text-[0.8rem]">All rights reserved.</p>
              <p className="text-[0.8rem]">
                KeelWorks is a 501(c)(3) charitable foundation (EIN:
                80-0325606).
              </p>
            </div>

            {/* <div className="">
              <button
                className="w-[116px] h-[47px] bg-primary500 rounded-full hover:bg-primary300 transition duration-[300ms] ease-linear text-fontPrimary font-semibold"
                onClick={() => {
                  window.open(
                    "https://www.every.org/keelworks-foundation?utm_campaign=donate-link&method=card%2Cbank%2Cpaypal%2Cpay%2Cvenmo%2Cgift%2Cstocks%2Cdaf#/donate",
                    "_blank"
                  );
                }}
              >
                Donate
              </button>
            </div> */}

            <div className="hidden h-full md:flex items-end md:order-2 md:mt-8">
              <div className="flex space-x-8">
                <a
                  href="https://www.linkedin.com/company/keelworks-foundation/"
                  className="text-white hover:text-gray-500"
                  target="_blank"
                >
                  <div className="p-2 border-2 rounded-full hover:border-gray-500 ">
                    <FaLinkedinIn size={24} />
                  </div>
                </a>
                <a
                  href="https://www.youtube.com/@thekeelworksfundation8668"
                  className="text-white hover:text-gray-500"
                  target="_blank"
                >
                  <div className="p-2 border-2 rounded-full hover:border-gray-500">
                    <FaYoutube size={24} />
                  </div>
                </a>
                <a
                  href="https://x.com/keelworksthe"
                  className="text-white hover:text-gray-500"
                  target="_blank"
                >
                  <div className="p-2 border-2 rounded-full hover:border-gray-500">
                    <FaXTwitter size={24} />
                  </div>
                </a>
                <a
                  href="https://www.facebook.com/TheKeelWorks"
                  className="text-white hover:text-gray-500"
                  target="_blank"
                >
                  <div className="p-2 border-2 rounded-full hover:border-gray-500">
                    <FaFacebookF size={24} />
                  </div>
                </a>
                <a
                  href="https://www.instagram.com/thekeelworks/"
                  className="text-white hover:text-gray-500"
                  target="_blank"
                >
                  <div className="p-2 border-2 rounded-full hover:border-gray-500">
                    <FaInstagram size={24} />
                  </div>
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col space-y-5 items-start md:place-self-end md:order-3">
            <Link to="/about" className="text-white hover:text-gray-500">
              About Us
            </Link>
            <Link to="/getinvolved" className="text-white hover:text-gray-500">
              Get Involved
            </Link>
            <Link
              to="/getinvolved#opportunities"
              className="text-white hover:text-gray-500"
            >
              Opportunities
            </Link>
            <Link to="/oursolutions" className="text-white hover:text-gray-500">
              Our Solutions
            </Link>
            <Link to="/blog" className="text-white hover:text-gray-500">
              News & Insights
            </Link>
            <Link
              to="/success_stories"
              className="text-white hover:text-gray-500"
            >
              Success Stories
            </Link>
            <Link
              to="getinvolved#faq"
              className="text-white hover:text-gray-500"
            >
              FAQ
            </Link>
            <Link to="/contactus" className="text-white hover:text-gray-500">
              Contact Us
            </Link>
            <Link
              to="/non_dis_policy"
              className="text-white hover:text-gray-500"
            >
              Non-discrimination Policy
            </Link>
            <Link
              to="/privacy_policy"
              className="text-white hover:text-gray-500"
            >
              Privacy Policy
            </Link>
          </div>

          <div className="md:hidden h-full flex flex-col justify-end md:place-self-center md:order-2">
            <div className="flex space-x-8">
              <a
                href="https://www.linkedin.com/company/keelworks-foundation/"
                className="text-white hover:text-gray-500"
              >
                <div className="p-2 border-2 rounded-full hover:border-gray-500">
                  <FaLinkedinIn size={24} />
                </div>
              </a>
              <a
                href="https://www.youtube.com/@thekeelworksfundation8668"
                className="text-white hover:text-gray-500"
              >
                <div className="p-2 border-2 rounded-full hover:border-gray-500">
                  <FaYoutube size={24} />
                </div>
              </a>
              <a
                href="https://x.com/keelworksthe"
                className="text-white hover:text-gray-500"
              >
                <div className="p-2 border-2 rounded-full hover:border-gray-500">
                  <FaXTwitter size={24} />
                </div>
              </a>
              <a
                href="https://www.facebook.com/TheKeelWorks"
                className="text-white hover:text-gray-500"
              >
                <div className="p-2 border-2 rounded-full hover:border-gray-500">
                  <FaFacebookF size={24} />
                </div>
              </a>
              <a
                href="https://www.instagram.com/thekeelworks/"
                className="text-white hover:text-gray-500"
              >
                <div className="p-2 border-2 rounded-full hover:border-gray-500">
                  <FaInstagram size={24} />
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
