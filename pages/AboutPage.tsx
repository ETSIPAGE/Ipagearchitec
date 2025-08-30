import React from 'react';
// FIX: Import `Variants` from `framer-motion` to fix type inference issues with animation variants.
import { motion, Variants } from 'framer-motion';

// FIX: Explicitly type animation variants with the `Variants` type to prevent TypeScript errors.
const itemVariants: Variants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 100,
    },
  },
};

const AboutPage: React.FC = () => {
    const timeline = [
        { year: 2021, event: "IPAGEARCHITEC was founded by architects and AI researchers to revolutionize rendering services." },
        { year: 2022, event: "Completed our 100th client project, refining our unique blend of artistry and AI." },
        { year: 2023, event: "Expanded our team of 3D artists and launched our advanced style-transfer service." },
        { year: 2024, event: "Became a trusted rendering partner for over 50 architectural firms worldwide." },
    ];

    const team = [
        { name: "Alex Johnson", role: "CEO & Co-Founder", img: "https://picsum.photos/seed/alex/400/400" },
        { name: "Maria Garcia", role: "Head of 3D Artistry", img: "https://picsum.photos/seed/maria/400/400" },
        { name: "Sam Chen", role: "Head of Client Relations", img: "https://picsum.photos/seed/sam/400/400" },
        { name: "Emily White", role: "Lead AI Researcher", img: "https://picsum.photos/seed/emily/400/400" },
    ];

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Our Story Section */}
      <motion.section 
        className="text-center"
        initial="hidden"
        animate="visible"
        variants={{ visible: { transition: { staggerChildren: 0.2 }}}}
      >
        <motion.h1 variants={itemVariants} className="text-4xl md:text-5xl font-bold text-gray-800">Our Story</motion.h1>
        <motion.p variants={itemVariants} className="mt-4 max-w-3xl mx-auto text-lg text-gray-600">
          We started IPAGEARCHITEC with a simple mission: to provide architects and designers with world-class rendering services, powered by cutting-edge AI and a team of passionate 3D artists. We handle the pixels, so you can focus on the big picture.
        </motion.p>
      </motion.section>

      {/* Timeline Section */}
      <section className="mt-20">
        <div className="relative max-w-2xl mx-auto">
          <div className="absolute left-1/2 w-0.5 h-full bg-blue-200 transform -translate-x-1/2"></div>
          {timeline.map((item, index) => (
            <motion.div
              key={index}
              className="relative mb-8 flex items-center"
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5 }}
            >
              <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left ml-auto'}`}>
                <div className="bg-white p-4 rounded-lg shadow-md">
                  <h3 className="font-bold text-lg text-primary">{item.year}</h3>
                  <p className="text-gray-600">{item.event}</p>
                </div>
              </div>
              <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-white"></div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Meet the Team Section */}
      <section className="mt-20 text-center">
        <motion.h2
            initial={{y:20, opacity:0}} whileInView={{y:0, opacity:1}} viewport={{once: true}}
            className="text-4xl font-bold">Meet the Team</motion.h2>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {team.map((member, index) => (
                <motion.div 
                    key={index} 
                    className="group"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                    <div className="relative overflow-hidden rounded-lg">
                        <img src={member.img} alt={member.name} className="w-full h-auto object-cover rounded-lg transform group-hover:scale-110 transition-transform duration-300"/>
                        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-end p-4">
                            <div>
                                <h3 className="text-white font-bold text-lg">{member.name}</h3>
                                <p className="text-blue-200">{member.role}</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            ))}
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
