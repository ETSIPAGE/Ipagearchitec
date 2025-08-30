import React, { useState, useRef } from 'react';
import { motion, Variants } from 'framer-motion';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import AnimatedCounter from '../components/AnimatedCounter';
import { CheckCircleIcon, UploadCloudIcon, CogIcon, DownloadCloudIcon, ImageIcon } from '../components/icons';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 100,
    },
  },
};

interface StylePreset {
    id: number | string;
    src: string;
    alt: string;
}

const HomePage: React.FC = () => {
    const [engine] = useState('Render');
    const [newsletterEmail, setNewsletterEmail] = useState('');
    const [newsletterMessage, setNewsletterMessage] = useState('');

    const handleNewsletterSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (newsletterEmail) {
            console.log('Subscribing:', newsletterEmail);
            setNewsletterMessage('Thank you for subscribing!');
            setNewsletterEmail('');
            setTimeout(() => setNewsletterMessage(''), 3000);
        }
    };
    
    const stylePresets: StylePreset[] = [
        { id: 1, src: "https://i.imgur.com/yvC9YpD.png", alt: "Modern house style" },
        { id: 2, src: "https://i.imgur.com/jM8c3E9.png", alt: "Farmhouse style" },
        { id: 3, src: "https://i.imgur.com/bFzL1fE.png", alt: "Conceptual style" },
        { id: 4, src: "https://i.imgur.com/kGq9dYg.png", alt: "Brick building style" },
        { id: 5, src: "https://i.imgur.com/wX3pB4h.png", alt: "A-frame cabin style" },
        { id: 6, src: "https://i.imgur.com/qR8a9Tf.png", alt: "Interior design style" },
    ];
    
    const testimonials = [
        {
            quote: "IPAGEARCHITEC's service completely changed our workflow. The quality of the renders is breathtaking, and the turnaround time is unbelievably fast. What used to take us days, they deliver in hours.",
            name: "Sarah Johnson",
            title: "Lead Architect, Studio Design",
            avatar: "https://i.pravatar.cc/150?img=1"
        },
        {
            quote: "As a solo practitioner, IPAGEARCHITEC is my secret weapon. I can now compete with larger firms by offering clients photorealistic visuals without the overhead of an in-house rendering team.",
            name: "Michael Chen",
            title: "Founder, Chen Architecture",
            avatar: "https://i.pravatar.cc/150?img=2"
        },
        {
            quote: "The team's ability to interpret our sketches and produce varied, high-quality stylistic options is incredible. They make the design process much more collaborative and exciting for our clients.",
            name: "Emily Rodriguez",
            title: "Interior Designer, ER Designs",
            avatar: "https://i.pravatar.cc/150?img=3"
        }
    ];


  return (
    <div className="overflow-x-hidden bg-gray-50">
      {/* Hero Section */}
      <section className="bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <motion.div variants={containerVariants} initial="hidden" animate="visible">
                    <motion.h1 variants={itemVariants} className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
                        Stunning Architectural Renders, Delivered in Days
                    </motion.h1>
                    <motion.ul variants={itemVariants} className="mt-6 space-y-3 text-lg text-gray-600">
                        <li className="flex items-center"><CheckCircleIcon className="w-6 h-6 text-primary mr-3 flex-shrink-0" /> Expert 3D artists powered by AI.</li>
                        <li className="flex items-center"><CheckCircleIcon className="w-6 h-6 text-primary mr-3 flex-shrink-0" /> Fast turnarounds to meet your deadlines.</li>
                        <li className="flex items-center"><CheckCircleIcon className="w-6 h-6 text-primary mr-3 flex-shrink-0" /> Photorealistic quality that wows clients.</li>
                        <li className="flex items-center"><CheckCircleIcon className="w-6 h-6 text-primary mr-3 flex-shrink-0" /> Simple, transparent pricing.</li>
                    </motion.ul>
                    <motion.div variants={itemVariants} className="mt-8">
                        <Button><Link to="/contact">Get a Free Quote</Link></Button>
                    </motion.div>
                </motion.div>
                <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }} 
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    <img src="https://i.imgur.com/Wb1pB4Y.png" alt="Photorealistic kitchen and dining room render" className="rounded-lg shadow-2xl" />
                </motion.div>
            </div>
        </div>
      </section>

      {/* Logos/Trusted By Section */}
      <section className="py-12 bg-gray-50 border-y border-gray-200">
        <div className="container mx-auto px-4 text-center">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">We work with files from any CAD and 3D modeling software</h3>
            <div className="mt-6 flex flex-wrap justify-center items-center gap-x-8 gap-y-4 md:gap-x-12 text-gray-500">
                <span className="font-medium text-lg">Chief Architect</span>
                <span className="font-medium text-lg">SketchUp</span>
                <span className="font-medium text-lg">Revit</span>
                <span className="font-medium text-lg">Rhinoceros</span>
            </div>
        </div>
      </section>
      
      {/* Key Statistics Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl font-bold"
            >
                Powering the Future of Design
            </motion.h2>
            <motion.p
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: 0.1 }}
                 className="mt-4 max-w-2xl mx-auto text-lg text-gray-600"
            >
                Our combination of expert artists and AI technology brings your vision to life with incredible speed and accuracy.
            </motion.p>
            <motion.div
                className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={containerVariants}
            >
                <motion.div variants={itemVariants} className="bg-gray-50 p-8 rounded-xl border border-gray-200">
                    <h3 className="text-4xl md:text-5xl font-bold text-primary">
                        <AnimatedCounter to={100} suffix="k+" />
                    </h3>
                    <p className="mt-2 text-gray-600 font-medium">Designs Rendered</p>
                </motion.div>
                <motion.div variants={itemVariants} className="bg-gray-50 p-8 rounded-xl border border-gray-200">
                    <h3 className="text-4xl md:text-5xl font-bold text-primary">
                         <AnimatedCounter to={5} suffix="k+" />
                    </h3>
                    <p className="mt-2 text-gray-600 font-medium">Happy Clients</p>
                </motion.div>
                <motion.div variants={itemVariants} className="bg-gray-50 p-8 rounded-xl border border-gray-200">
                    <h3 className="text-4xl md:text-5xl font-bold text-primary">
                        &lt;<AnimatedCounter to={48} suffix="hr" />
                    </h3>
                    <p className="mt-2 text-gray-600 font-medium">Average Turnaround</p>
                </motion.div>
            </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl font-bold"
            >
                Loved by architects and designers worldwide
            </motion.h2>
            <motion.div
                className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={{
                    visible: { transition: { staggerChildren: 0.2 } }
                }}
            >
                {testimonials.map((testimonial, index) => (
                    <motion.div
                        key={index}
                        className="bg-white p-8 rounded-xl border border-gray-200 text-left flex flex-col"
                        variants={itemVariants}
                    >
                        <div className="flex items-center mb-4">
                            {[...Array(5)].map((_, i) => (
                                <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                            ))}
                        </div>
                        <p className="text-gray-600 mb-6 flex-grow">"{testimonial.quote}"</p>
                        <div className="flex items-center mt-auto">
                            <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full mr-4 object-cover" />
                            <div>
                                <p className="font-semibold text-gray-800">{testimonial.name}</p>
                                <p className="text-gray-500 text-sm">{testimonial.title}</p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </div>
      </section>

      {/* Render Process Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <span className="text-sm font-bold text-primary bg-blue-100 px-3 py-1 rounded-full">OUR PROCESS</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-4">From Your Model to Photorealistic Masterpiece</h2>
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-5 gap-8 items-center">
            <motion.img initial={{opacity: 0, x: -50}} whileInView={{opacity: 1, x:0}} viewport={{once: true}} src="https://i.imgur.com/3i4AIg0.png" alt="CAD model of a kitchen" className="rounded-lg shadow-xl lg:col-span-2" />
            <motion.div initial={{opacity: 0, scale: 0.9}} whileInView={{opacity: 1, scale:1}} viewport={{once: true}} className="lg:col-span-1">
                <div className="text-5xl font-bold text-gray-200">→</div>
            </motion.div>
            <motion.img initial={{opacity: 0, x: 50}} whileInView={{opacity: 1, x:0}} viewport={{once: true}} src="https://i.imgur.com/GZp03T3.png" alt="Photorealistic render of a kitchen" className="rounded-lg shadow-xl lg:col-span-2" />
          </div>
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
              <div className="p-4">
                  <div className="flex items-center"><UploadCloudIcon className="w-8 h-8 text-primary" /><span className="ml-3 font-bold text-lg">1. Submit Your Design</span></div>
                  <p className="mt-2 text-gray-600">Send us your 3D model from SketchUp, Revit, or any other CAD software. Tell us about your desired lighting, mood, and materials.</p>
              </div>
              <div className="p-4">
                   <div className="flex items-center"><CogIcon className="w-8 h-8 text-primary" /><span className="ml-3 font-bold text-lg">2. We Work Our Magic</span></div>
                  <p className="mt-2 text-gray-600">Our team of expert 3D artists gets to work, applying textures, setting up lighting, and using our AI tools to accelerate the rendering process.</p>
              </div>
              <div className="p-4">
                  <div className="flex items-center"><DownloadCloudIcon className="w-8 h-8 text-primary" /><span className="ml-3 font-bold text-lg">3. Receive Your Renders</span></div>
                  <p className="mt-2 text-gray-600">We deliver stunning, high-resolution renders for your review. We'll work with you on any revisions to ensure it's perfect.</p>
              </div>
          </div>
        </div>
      </section>

      {/* Style Exploration Section */}
       <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <span className="text-sm font-bold text-primary bg-blue-100 px-3 py-1 rounded-full">STYLE EXPLORATION</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-4">Experiment with Endless Design Variations</h2>
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-5 gap-8 items-center">
            <motion.img initial={{opacity: 0, x: -50}} whileInView={{opacity: 1, x:0}} viewport={{once: true}} src="https://i.imgur.com/Y4k3e6X.png" alt="Architectural sketch of a modern house" className="rounded-lg shadow-xl lg:col-span-2" />
            <motion.div initial={{opacity: 0, scale: 0.9}} whileInView={{opacity: 1, scale:1}} viewport={{once: true}} className="bg-white p-8 rounded-lg shadow-2xl border border-gray-100 lg:col-span-1 h-full">
               <h4 className="font-semibold text-gray-700">Explore Our Styles</h4>
               <div className="mt-4 grid grid-cols-3 gap-2">
                    {stylePresets.map(style => (
                        <img key={style.id} src={style.src} alt={style.alt} className="rounded-md object-cover w-full aspect-square" />
                    ))}
                </div>
            </motion.div>
            <motion.img initial={{opacity: 0, x: 50}} whileInView={{opacity: 1, x:0}} viewport={{once: true}} src="https://i.imgur.com/5wZ2aJc.png" alt="Render of a modern house in a forest" className="rounded-lg shadow-xl lg:col-span-2" />
          </div>
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
              <div className="p-4">
                  <div className="flex items-center"><UploadCloudIcon className="w-8 h-8 text-primary" /><span className="ml-3 font-bold text-lg">1. Provide a Concept</span></div>
                  <p className="mt-2 text-gray-600">Send us your rough concept, whether it's a sketch, line drawing, or a basic 3D model.</p>
              </div>
              <div className="p-4">
                   <div className="flex items-center"><ImageIcon className="w-8 h-8 text-primary" /><span className="ml-3 font-bold text-lg">2. Share a Reference</span></div>
                  <p className="mt-2 text-gray-600">Show us an image of a design you want us to draw inspiration from, or select a style from our extensive library.</p>
              </div>
              <div className="p-4">
                  <div className="flex items-center"><CogIcon className="w-8 h-8 text-primary" /><span className="ml-3 font-bold text-lg">3. We Create Your Vision</span></div>
                  <p className="mt-2 text-gray-600">We apply the style from your reference to the geometry of your input design, creating a unique, stylized visualization.</p>
              </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
            <motion.div
                className="max-w-3xl mx-auto text-center bg-gray-50 p-8 sm:p-12 rounded-2xl border border-gray-200"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5 }}
            >
                <h2 className="text-3xl md:text-4xl font-bold">Stay Ahead of the Curve</h2>
                <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
                    Subscribe to our newsletter for the latest in AI architecture, case studies, and exclusive offers on our rendering services.
                </p>
                <form className="mt-8 max-w-lg mx-auto flex flex-col sm:flex-row gap-4" onSubmit={handleNewsletterSubmit}>
                    <input
                        type="email"
                        placeholder="Enter your email address"
                        className="w-full px-5 py-3 border border-gray-300 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        value={newsletterEmail}
                        onChange={(e) => setNewsletterEmail(e.target.value)}
                        required
                    />
                    <Button type="submit" className="flex-shrink-0">
                        Subscribe
                    </Button>
                </form>
                {newsletterMessage && (
                    <p className="mt-4 text-sm text-green-600 transition-opacity duration-300">{newsletterMessage}</p>
                )}
            </motion.div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div 
            className="rounded-lg p-12 text-center text-white bg-gradient-to-r from-blue-500 via-blue-600 to-indigo-600 animate-gradient-x"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold">Ready to Transform Your Designs?</h2>
            <p className="mt-2 text-lg">Let us bring your vision to life. Get a free, no-obligation quote for your project today.</p>
            <div className="mt-6">
              <Button variant="secondary" className="bg-white text-primary hover:bg-gray-100 border-none">
                <Link to="/contact">Request a Consultation</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
