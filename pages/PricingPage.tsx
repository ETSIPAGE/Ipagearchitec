import React from 'react';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import { PRICING_PLANS } from '../constants';
import { CheckCircleIcon } from '../components/icons';

const PricingPage: React.FC = () => {
  return (
    <div className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h1
            initial={{y:20, opacity:0}} animate={{y:0, opacity:1}}
            className="text-4xl md:text-5xl font-bold text-gray-800">
          Simple, Transparent Pricing
        </motion.h1>
        <motion.p 
            initial={{y:20, opacity:0}} animate={{y:0, opacity:1}} transition={{delay: 0.2}}
            className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
          Choose the package that's right for your project. No hidden fees.
        </motion.p>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {PRICING_PLANS.map((plan, index) => (
            <motion.div
              key={plan.name}
              className={`relative bg-white rounded-xl shadow-md p-8 flex flex-col h-full ${plan.popular ? 'border-4 border-primary' : 'border-4 border-transparent'}`}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -10, boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.25)' }}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white px-4 py-1 rounded-full text-sm font-semibold animate-pulse-badge">
                  Best Value
                </div>
              )}
              <h2 className="text-2xl font-bold text-gray-800">{plan.name}</h2>
              {plan.price !== null ? (
                <p className="mt-4">
                  <span className="text-5xl font-extrabold">${plan.price}</span>
                  <span className="text-gray-500">/{plan.priceUnit.split(' ')[1]}</span>
                </p>
              ) : (
                <p className="mt-4 text-3xl font-bold">Custom</p>
              )}
              <p className="mt-2 text-gray-500 h-10">{plan.description}</p>
              
              <ul className="mt-8 space-y-4 text-left">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start">
                    <CheckCircleIcon className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-10">
                <Button variant={plan.popular ? 'primary' : 'secondary'} className="w-full">
                  {plan.price !== null ? 'Get Started' : 'Contact Sales'}
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PricingPage;
