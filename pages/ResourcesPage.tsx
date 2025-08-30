import React from 'react';
import { motion } from 'framer-motion';
import Accordion from '../components/Accordion';

const faqItems = [
  {
    title: "What is IPAGEARCHITEC?",
    content: "IPAGEARCHITEC is a professional creative service that provides high-quality, AI-powered architectural renderings for architects, interior designers, and real estate developers."
  },
  {
    title: "Who are your services for?",
    content: "Our services are designed for any professional who needs stunning architectural visualizations, from solo practitioners and small firms to large development corporations."
  },
  {
    title: "What is your typical process?",
    content: "Our process is simple. You send us your 3D model and project details. We then assign a dedicated artist to your project, create the renders, and send them to you for review. We include revision rounds to ensure you are 100% satisfied."
  },
  {
    title: "What files do I need to provide?",
    content: "We can work with most standard 3D file formats, such as .skp (SketchUp), .rvt (Revit), .3ds, .obj, and .fbx. Please also include any information about desired materials, lighting, and mood."
  },
  {
    title: "How long does it take to get my renders?",
    content: "Turnaround time depends on the project complexity and package chosen. Our standard turnaround is typically 2-3 business days, with priority options available for faster delivery."
  },
   {
    title: "What do I receive as a final deliverable?",
    content: "You will receive high-resolution (4K) images in your preferred format (e.g., JPG, PNG, TIFF), along with a commercial license that grants you full rights to use the images for marketing and client presentations."
  }
];

const ResourcesPage: React.FC = () => {
  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800">Resources</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
            Find answers to common questions about our rendering services.
          </p>
        </motion.div>
        
        <motion.div
          className="mt-16 max-w-3xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h2 className="text-2xl font-semibold mb-6">Frequently Asked Questions</h2>
          <Accordion items={faqItems} />
        </motion.div>
      </div>
    </div>
  );
};

export default ResourcesPage;
