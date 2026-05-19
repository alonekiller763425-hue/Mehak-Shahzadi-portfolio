import Link from "next/link";

import {
  ACHIEVEMENTS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  SERVICES,
} from "@/constants";

export const ProfileSections = () => {
  return (
    <>
      <section
        id="about"
        className="relative flex flex-col items-center justify-center px-6 py-20"
      >
        <div className="w-full max-w-6xl rounded-lg border border-[#2A0E61] bg-[#0300145d] p-6 shadow-lg shadow-[#2A0E61]/30 md:p-10">
          <p className="Welcome-text mb-3 text-center text-[13px] uppercase tracking-[3px]">
            About Me
          </p>
          <h2 className="text-center text-3xl font-semibold text-white md:text-[40px]">
            {PROFILE.name} - {PROFILE.title}
          </h2>
          <p className="mx-auto mt-6 max-w-4xl text-center text-base leading-8 text-gray-300 md:text-lg">
            {PROFILE.intro}
          </p>
          <p className="mx-auto mt-5 max-w-4xl text-center text-base leading-8 text-gray-400">
            {PROFILE.cvSummary}
          </p>
        </div>
      </section>

      <section
        id="services"
        className="relative flex flex-col items-center justify-center px-6 py-16"
      >
        <h2 className="text-[34px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 md:text-[40px]">
          Services
        </h2>
        <div className="mt-10 grid w-full max-w-6xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => (
            <div
              key={service}
              className="rounded-lg border border-[#2A0E61] bg-[#0300145d] p-5 text-center text-gray-200 shadow-lg shadow-[#2A0E61]/20"
            >
              {service}
            </div>
          ))}
        </div>
      </section>

      <section className="relative grid w-full grid-cols-1 gap-8 px-6 py-16 lg:grid-cols-2 lg:px-16">
        <div className="rounded-lg border border-[#2A0E61] bg-[#0300145d] p-6 shadow-lg shadow-[#2A0E61]/20">
          <h2 className="mb-6 text-3xl font-semibold text-white">
            Work Experience
          </h2>
          <div className="flex flex-col gap-5">
            {EXPERIENCE.map((item) => (
              <div key={`${item.company}-${item.year}`} className="text-gray-300">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-semibold text-white">
                      {item.company}
                    </h3>
                    <p className="text-[#b49bff]">{item.role}</p>
                  </div>
                  <span className="text-sm font-semibold text-cyan-300">
                    {item.year}
                  </span>
                </div>
                <p className="mt-3 leading-7 text-gray-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-[#2A0E61] bg-[#0300145d] p-6 shadow-lg shadow-[#2A0E61]/20">
          <h2 className="mb-6 text-3xl font-semibold text-white">Education</h2>
          <div className="flex flex-col gap-5">
            {EDUCATION.map((item) => (
              <div key={`${item.institute}-${item.year}`} className="text-gray-300">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-semibold text-white">
                      {item.institute}
                    </h3>
                    <p className="text-[#b49bff]">{item.degree}</p>
                  </div>
                  <span className="text-sm font-semibold text-cyan-300">
                    {item.year}
                  </span>
                </div>
                <p className="mt-3 leading-7 text-gray-400">{item.location}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-[#2A0E61] bg-[#0300145d] p-6 shadow-lg shadow-[#2A0E61]/20 lg:col-span-2">
          <h2 className="mb-6 text-3xl font-semibold text-white">
            Achievement
          </h2>
          {ACHIEVEMENTS.map((item) => (
            <div key={`${item.title}-${item.year}`} className="text-gray-300">
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-xl font-semibold text-white">
                  {item.title}
                </h3>
                <span className="text-sm font-semibold text-cyan-300">
                  {item.year}
                </span>
              </div>
              <p className="mt-3 leading-7 text-gray-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="contact"
        className="relative flex flex-col items-center justify-center px-6 py-20"
      >
        <div className="w-full max-w-5xl rounded-lg border border-[#2A0E61] bg-[#0300145d] p-6 text-center shadow-lg shadow-[#2A0E61]/30 md:p-10">
          <h2 className="text-[34px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 md:text-[40px]">
            Contact
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-gray-300">
            Available for modern websites, full stack web apps, 3D web
            experiences, business websites, eCommerce platforms, admin panels
            and database-integrated projects.
          </p>
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            <Link
              href={`mailto:${PROFILE.email}`}
              className="rounded-lg border border-[#2A0E61] p-4 text-gray-200 transition hover:border-[#7042f8]"
            >
              {PROFILE.email}
            </Link>
            <Link
              href={`tel:${PROFILE.phone}`}
              className="rounded-lg border border-[#2A0E61] p-4 text-gray-200 transition hover:border-[#7042f8]"
            >
              {PROFILE.phone}
            </Link>
            <div className="rounded-lg border border-[#2A0E61] p-4 text-gray-200">
              {PROFILE.location}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
