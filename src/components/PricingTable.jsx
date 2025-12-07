import React, { useState } from 'react';
import { Check, X } from 'lucide-react';
import Button from './Button';
import Card from './Card';
import { classNames } from '../utils/helpers';

const PricingTable = () => {
  const [annual, setAnnual] = useState(true);

  const plans = [
    {
      name: 'Starter',
      price: annual ? 19 : 29,
      description: 'Perfect for individuals and small projects.',
      features: ['5 Projects', 'Basic Analytics', 'Community Support', '1GB Storage'],
      notIncluded: ['Custom Domain', 'Priority Support'],
    },
    {
      name: 'Pro',
      price: annual ? 49 : 69,
      description: 'For growing businesses and teams.',
      popular: true,
      features: ['Unlimited Projects', 'Advanced Analytics', 'Priority Support', '10GB Storage', 'Custom Domain'],
      notIncluded: [],
    },
    {
      name: 'Enterprise',
      price: annual ? 99 : 129,
      description: 'Maximum power and control.',
      features: ['Unlimited Everything', 'Dedicated Support', 'SLA', 'Custom Integrations', 'SSO'],
      notIncluded: [],
    },
  ];

  return (
    <div className="w-full py-12">
      <div className="flex justify-center mb-12">
        <div className="relative flex bg-slate-100 p-1 rounded-xl dark:bg-slate-800">
          <button
            onClick={() => setAnnual(false)}
            className={classNames(
              "relative z-10 px-6 py-2 text-sm font-medium transition-colors duration-300 rounded-lg",
              !annual ? "text-slate-900 bg-white shadow-sm dark:bg-slate-700 dark:text-white" : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            )}
          >
            Monthly
          </button>
          <button
            onClick={() => setAnnual(true)}
            className={classNames(
              "relative z-10 px-6 py-2 text-sm font-medium transition-colors duration-300 rounded-lg",
              annual ? "text-slate-900 bg-white shadow-sm dark:bg-slate-700 dark:text-white" : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            )}
          >
            Yearly <span className="text-xs text-green-500 ml-1 font-bold">-20%</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto px-4">
        {plans.map((plan) => (
          <Card
            key={plan.name}
            className={classNames(
              "relative flex flex-col p-8",
              plan.popular ? "border-primary ring-2 ring-primary/20 shadow-2xl shadow-primary/10" : ""
            )}
            hover={true}
          >
            {plan.popular && (
              <div className="absolute top-0 right-0 -mt-4 mr-4 px-3 py-1 bg-gradient-to-r from-primary to-secondary text-white text-xs font-bold rounded-full shadow-lg">
                MOST POPULAR
              </div>
            )}
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">{plan.name}</h3>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{plan.description}</p>
            <div className="my-6">
              <span className="text-4xl font-extrabold text-slate-900 dark:text-white">${plan.price}</span>
              <span className="text-slate-500 dark:text-slate-400">/month</span>
            </div>
            <Button variant={plan.popular ? 'primary' : 'outline'} className="w-full mb-8">
              Choose {plan.name}
            </Button>
            <ul className="space-y-4 mb-auto">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-center text-sm text-slate-600 dark:text-slate-300">
                  <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                  {feature}
                </li>
              ))}
              {plan.notIncluded?.map((feature) => (
                <li key={feature} className="flex items-center text-sm text-slate-400 dark:text-slate-600">
                  <X className="w-5 h-5 text-slate-300 mr-3 flex-shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default PricingTable;
