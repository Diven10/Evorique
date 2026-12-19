import React from 'react';

export const Services: React.FC = () => {
  const services = [
    {
      number: '01',
      title: 'Websites & Landing Pages',
      description:
        'Considered, responsive websites that help businesses communicate clearly and establish a stronger digital presence.',
      focus: 'Editorial design, responsive frontends, bespoke animations, performance optimization.',
    },
    {
      number: '02',
      title: 'Full-Stack Web Applications',
      description:
        'Functional web applications, dashboards, and custom digital tools built around real requirements.',
      focus: 'Custom React & TypeScript architecture, RESTful/GraphQL APIs, interactive data tools.',
    },
    {
      number: '03',
      title: 'Maintenance & Improvements',
      description:
        'Practical refinements, bug fixes, responsive improvements, and ongoing website support.',
      focus: 'Core Web Vitals auditing, feature enhancements, cross-browser debugging, refactoring.',
    },
  ];

  return (
    <section id="services" className="scroll-mt-20 py-24 sm:py-32 md:py-40 px-6 sm:px-10 lg:px-12 bg-[#F5F1E7]">
      <div className="max-w-6xl mx-auto space-y-16 sm:space-y-24">
        {/* Section Heading */}
        <div className="space-y-4 max-w-2xl">
          <p className="font-serif italic text-base sm:text-lg text-[#756F65]">
            Services &amp; Capabilities
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal text-[#292622] tracking-tight leading-[1.05]">
            Thoughtful design. <br className="hidden sm:inline" />
            <span className="italic">Dependable development.</span>
          </h2>
        </div>

        {/* Minimal Typography-Led Editorial Service List */}
        <div className="border-t border-b border-[#D8D1C5] divide-y divide-[#D8D1C5]">
          {services.map((service) => (
            <div
              key={service.number}
              className="py-12 sm:py-16 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-baseline"
            >
              {/* Service Number */}
              <div className="lg:col-span-2">
                <span className="font-serif italic text-xl sm:text-2xl text-[#756F65]">
                  {service.number} —
                </span>
              </div>

              {/* Service Title */}
              <div className="lg:col-span-5">
                <h3 className="font-serif text-3xl sm:text-4xl text-[#292622] font-normal tracking-tight">
                  {service.title}
                </h3>
              </div>

              {/* Service Description & Discipline */}
              <div className="lg:col-span-5 space-y-3">
                <p className="font-serif text-lg sm:text-xl text-[#756F65] leading-relaxed">
                  {service.description}
                </p>
                <p className="font-serif italic text-sm sm:text-base text-[#817966]">
                  {service.focus}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
