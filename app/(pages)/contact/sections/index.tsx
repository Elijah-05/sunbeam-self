"use client";
import { Button } from "@/components/ui/button";
import heroImage from "@/public/asset/hero-contact.webp";
import Image from "next/image";
import { useState } from "react";
import image from "@/public/asset/contact-home-bg.webp";
import { FiMapPin } from "react-icons/fi";
import { BsTelephone } from "react-icons/bs";
import { IoMailOpenOutline } from "react-icons/io5";
import { Fredoka } from "next/font/google";
import { motion, useScroll, useTransform } from "framer-motion";
import heroIcon from "@/public/asset/yellowsun.svg";
import heroIcon2 from "@/public/asset/heroicon22.svg";

import Link from "next/link";
import { SOCIAL_LINKS } from "@/lib/social-links";
const merriweather = Fredoka({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-merriweather",
});

export default function ContactSection() {
  const { scrollY } = useScroll(); // Detect scroll position
  const rotate = useTransform(scrollY, [0, 1300], [0, 360]);
  const rotate2 = useTransform(scrollY, [0, 1000], [0, 360]);
  const initialFormData = {
    name: "",
    email: "",
    phonenumber: "",
    message: "",
  };

  const [formData, setFormData] = useState(initialFormData);
  const [status, setStatus] = useState("");
  const [isAgreed, setIsAgreed] = useState(false);
  const [highlightDisclaimer, setHighlightDisclaimer] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isAgreed) {
      setStatus("Please accept the terms before submitting.");
      setHighlightDisclaimer(true);
      setTimeout(() => {
        setHighlightDisclaimer(false);
      }, 3000); // Highlights red for 3 seconds
      return;
    }

    setStatus("Submitting...");

    try {
      const response = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData }),
      });

      // Parse the JSON response
      const result = await response.json();

      if (response.ok) {
        setStatus("Form submitted successfully!");
        setFormData({ name: "", email: "", phonenumber: "", message: "" });
        setIsAgreed(false);
        console.log("Form data:", formData);
      } else {
        setStatus(`Error: ${result.error || "Failed to submit the form."}`);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setStatus("An error occurred. Please try again later.");
    }
  };
  return (
    <div>
      <div className="flex flex-col lg:flex-row h-auto py-[100px] lg:h-screen w-full pt-[90px] lg:py-0 px-4 lg:px-28 items-center bg-[#fff] justify-between">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-5 lg:gap-6 w-full lg:w-1/2"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={`${merriweather.variable} font-merriweather text-[35px] lg:text-[59px] font-semibold leading-none`}
          >
            We’re Here to Light the Way
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-[18px] lg:text-[20px] text-[#545454]"
          >
            We’re here to support you every step of the way! Whether you have
            questions about our services or want to learn how Sunbeam ABA
            Therapy can help your child, we’d love to hear from you. Reach out
            today, and let’s start this journey together!
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          ></motion.div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="hidden lg:flex items-center justify-end w-full lg:w-1/3 h-full z-10"
        >
          <Image src={heroImage} alt="logo" className="" priority />
        </motion.div>
      </div>

      <div className="flex flex-col lg:flex-row h-auto lg:h-screen  w-full bg-white z-0">
        <div
          className="flex flex-col relative  w-full lg:w-[600px] h-full bg-cover "
          style={{ backgroundImage: `url(${image.src})` }}
        >
          <div className="lg:absolute top-0 left-0 flex flex-col gap-6 lg:gap-8 w-full h-full bg-[#C3F498] bg-opacity-80 px-4 lg:pl-28 lg:pr-12 py-10 lg:py-28 text-black">
            <div
              className={` ${merriweather.variable} font-merriweather text-[#312f30] flex flex-col lg:gap-2 text-[36px] lg:text-[42px]  font-semibold leading-none `}
            >
              Contact Info
            </div>
            <div className="flex flex-col gap-5 lg:gap-8">
              <div className="flex flex-row gap-4 text-[20px] items-start ">
                <div className="w-[25px] lg:w-[30px] flex items-start justify-start">
                  <FiMapPin className="flex w-full h-full" />
                </div>
                <p className="text-wrap lg:text-nowrap">
                  274 Warner Milne RD
                  <br></br>Oregon City, OR 97045
                </p>
              </div>
              <div className="flex flex-row gap-4 text-[20px] items-center">
                <div className="w-[25px] lg:w-[30px] flex items-start justify-start">
                  <BsTelephone className="flex w-full h-full" />
                </div>

                <p>971-277-4483</p>
              </div>
              <div className="flex flex-row gap-4 text-[20px] items-start">
                <IoMailOpenOutline size={35} />
                <div className="flex flex-col gap-2">
                  <p>admin@sunbeamcenter.com</p>
                </div>
              </div>
              <div className="flex flex-col gap-3">
                <p className="text-[18px] font-semibold text-[#312f30]">
                  Connect with us
                </p>
                <div className="flex flex-wrap gap-3">
                  {SOCIAL_LINKS.map(({ name, href, Icon }) => (
                    <Link
                      key={name}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={name}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white/70 text-black transition hover:bg-white"
                    >
                      <Icon className="h-5 w-5" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center gap-6 lg:gap-8 w-full lg:w-2/3 h-full px-5  py-10 lg:py-28 bg-[#efffeaa4] ">
          <div className="w-full lg:w-[700px] flex items-start  ">
            {" "}
            <p
              className={` ${merriweather.variable} font-merriweather text-start text-[#312f30] flex flex-col lg:gap-2 text-[36px] lg:text-[42px] lg:w-[700px] font-semibold leading-none `}
            >
              More questions?
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4 w-full lg:w-[700px]"
          >
            <div>
              <label
                htmlFor="name"
                className="text-[18px] lg:text-[20px] block mb-2"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full border-b border-white bg-[#b7b5aa31] p-2 h-[40px] focus:outline-none focus:border-b-2 focus:border-white"
                required
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="text-[18px] lg:text-[20px] block mb-2"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full border-b border-white bg-[#b7b5aa31] p-2 h-[40px] focus:outline-none focus:border-b-2 focus:border-white"
                required
              />
            </div>
            <div>
              <label
                htmlFor="phonenumber"
                className="text-[18px] lg:text-[20px] block mb-2"
              >
                Phone Number
              </label>
              <input
                type="number"
                id="phonenumber"
                value={formData.phonenumber}
                onChange={handleInputChange}
                className="w-full border-b border-white bg-[#b7b5aa31] p-2 h-[40px] focus:outline-none focus:border-b-2 focus:border-white"
                required
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="text-[18px] lg:text-[20px] block mb-2"
              >
                Message
              </label>
              <textarea
                id="message"
                value={formData.message}
                onChange={handleInputChange}
                className="w-full border-b border-white bg-[#b7b5aa31] p-2 h-[80px] focus:outline-none focus:border-b-2 focus:border-white"
                required
              />
            </div>
            <div className="flex items-start gap-3 mt-2">
              <input
                type="checkbox"
                id="disclaimer-consent"
                checked={isAgreed}
                onChange={(e) => {
                  setIsAgreed(e.target.checked);
                  if (e.target.checked) setHighlightDisclaimer(false);
                }}
                className={`mt-1 h-4 w-4 rounded accent-primary transition-all duration-300 ${
                  highlightDisclaimer
                    ? "outline outline-2 outline-red-500 border-red-500"
                    : ""
                }`}
              />
              <label
                htmlFor="disclaimer-consent"
                className={`text-[13px] lg:text-[14px] leading-relaxed cursor-pointer transition-colors duration-300 ${
                  highlightDisclaimer
                    ? "text-red-500 font-medium"
                    : "text-[#545454]"
                }`}
              >
                By providing a telephone number and submitting the form, you are
                consenting to be contacted by SMS text message and agreeing to
                our{" "}
                <Link
                  href="/privacy-policy"
                  className="text-primary underline underline-offset-2"
                >
                  Privacy Policy
                </Link>
                . Message frequency may vary. Message and data rates may apply.
                Reply STOP to opt out of further messaging. Reply HELP for more
                information.
              </label>
            </div>
            <div className="w-full flex h-auto justify-end">
              <Button type="submit" disabled={!isAgreed}>
                Send
              </Button>
            </div>
          </form>
          {status && (
            <p
              className={`mt-4 ${
                highlightDisclaimer ? "text-red-500 font-medium" : ""
              }`}
            >
              {status}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}