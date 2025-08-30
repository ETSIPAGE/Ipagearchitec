import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircleIcon } from '../components/icons';

const serviceList = [
  {
    title: "Photorealistic Interior Rendering",
    description: "We bring your interior designs to life with breathtaking realism. Our artists masterfully handle lighting, materials, and textures to create spaces that feel both aspirational and believable.",
    image: "https://picsum.photos/seed/interior/800/600",
    points: ["Accurate material representation", "Advanced lighting and shadow simulation", "Detailed furniture and decor staging"],
  },
  {
    title: "Stunning Exterior Rendering",
    description: "Showcase your architectural vision in its intended environment. We create compelling exterior visualizations that capture the interplay of light, landscape, and structure.",
    image: "https://picsum.photos/seed/exterior/800/600",
    points: ["Realistic environmental integration", "Day, dusk, and night scenes", "High-detail landscaping and surroundings"],
  },
  {
    title: "Conceptual & Stylized Visuals",
    description: "Perfect for early-stage presentations or unique marketing materials. We can transform your sketches or models into artistic visuals that communicate mood and concept effectively.",
    image: "https://picsum.photos/seed/stylized/800/600",
    points: ["Wide range of artistic styles", "From watercolor to abstract", "Focus on form, massing, and light"],
  },
];

const ServiceSection: React.FC<{ service: typeof serviceList[0]; reverse?: boolean }> = ({ service, reverse = false }) => {
  const xVariant = reverse ? 100 : -100;
  return (
    <section className="py-16 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`grid grid-cols-1 md:grid-cols-2 gap-12 items-center ${reverse ? 'md:flex-row-reverse' : ''}`}>
          <motion.div
            initial={{ opacity: 0, x: xVariant }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <img src={service.image} alt={service.title} className="rounded-lg shadow-2xl" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: -xVariant }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <h2 className="text-3xl font-bold text-gray-800">{service.title}</h2>
            <p className="mt-4 text-gray-600">{service.description}</p>
            <ul className="mt-6 space-y-3">
              {service.points.map((point, i) => (
                <li key={i} className="flex items-center">
                  <CheckCircleIcon className="w-6 h-6 text-green-500 mr-3" />
                  <span className="text-gray-700">{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};


const FeaturesPage: React.FC = () => {
  return (
    <div className="bg-white">
      <div className="text-center pt-16">
        <motion.h1 
          initial={{y:20, opacity:0}} animate={{y:0, opacity:1}} transition={{duration: 0.5}}
          className="text-4xl md:text-5xl font-bold text-gray-800">Our Services</motion.h1>
        <motion.p 
          initial={{y:20, opacity:0}} animate={{y:0, opacity:1}} transition={{duration: 0.5, delay: 0.2}}
          className="mt-4 max-w-2xl mx-auto text-lg text-gray-600 px-4">
          We provide a comprehensive suite of rendering services to meet all your visualization needs.
        </motion.p>
      </div>

      <div className="divide-y divide-gray-100">
        {serviceList.map((service, index) => (
          <ServiceSection key={index} service={service} reverse={index % 2 !== 0} />
        ))}
      </div>
    </div>
  );
};

export default FeaturesPage;
