import React, { useState } from 'react';
import { Check, ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';
import PricingTable from '../components/PricingTable';
import Card from '../components/Card';
import Button from '../components/Button';
import { classNames } from '../utils/helpers';

const SaaSPage = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const faqs = [
    { q: "Can I cancel my subscription anytime?", a: "Yes, you can cancel your subscription at any time. Your access will continue until the end of your billing period." },
    { q: "Do you offer a free trial?", a: "We offer a 14-day free trial on all paid plans. No credit card required to start." },
    { q: "What payment methods do you accept?", a: "We accept all major credit cards (Visa, Mastercard, Amex) and PayPal." },
    { q: "Can I change plans later?", a: "Absolutely! You can upgrade or downgrade your plan at any time from your account settings." },
  ];

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="pt-32 pb-20 text-center bg-slate-50 dark:bg-slate-900">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 dark:text-white mb-6">
            Simple pricing for <span className="text-primary">everyone</span>.
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Choose the plan that fits your needs. No hidden fees, no surprises.
          </p>
        </div>
      </section>

      {/* Pricing */}
      <section className="pb-20 bg-slate-50 dark:bg-slate-900">
        <PricingTable />
      </section>

      {/* Feature Comparison */}
      <section className="py-20 border-y border-slate-200 dark:border-slate-800">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-slate-900 dark:text-white mb-16">Compare Plans</h2>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr>
                  <th className="p-4 border-b-2 border-slate-200 dark:border-slate-700 min-w-[200px]">Features</th>
                  <th className="p-4 border-b-2 border-slate-200 dark:border-slate-700 text-center font-bold text-slate-900 dark:text-white min-w-[150px]">Starter</th>
                  <th className="p-4 border-b-2 border-primary border-slate-200 dark:border-slate-700 text-center font-bold text-primary min-w-[150px] bg-primary/5 rounded-t-lg">Pro</th>
                  <th className="p-4 border-b-2 border-slate-200 dark:border-slate-700 text-center font-bold text-slate-900 dark:text-white min-w-[150px]">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: 'Projects', starter: '5', pro: 'Unlimited', ent: 'Unlimited' },
                  { feature: 'Storage', starter: '1GB', pro: '10GB', ent: 'Unlimited' },
                  { feature: 'Users', starter: '1', pro: '5', ent: 'Unlimited' },
                  { feature: 'Support', starter: 'Community', pro: 'Priority', ent: 'Dedicated' },
                  { feature: 'Custom Domain', starter: false, pro: true, ent: true },
                  { feature: 'API Access', starter: false, pro: true, ent: true },
                  { feature: 'SSO', starter: false, pro: false, ent: true },
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="p-4 border-b border-slate-100 dark:border-slate-800 font-medium text-slate-700 dark:text-slate-300">{row.feature}</td>
                    <td className="p-4 border-b border-slate-100 dark:border-slate-800 text-center text-slate-600 dark:text-slate-400">
                      {typeof row.starter === 'boolean' ? (row.starter ? <Check className="w-5 h-5 text-green-500 mx-auto" /> : '-') : row.starter}
                    </td>
                    <td className="p-4 border-b border-slate-100 dark:border-slate-800 text-center text-slate-900 dark:text-white font-medium bg-primary/5">
                      {typeof row.pro === 'boolean' ? (row.pro ? <Check className="w-5 h-5 text-green-500 mx-auto" /> : '-') : row.pro}
                    </td>
                    <td className="p-4 border-b border-slate-100 dark:border-slate-800 text-center text-slate-600 dark:text-slate-400">
                      {typeof row.ent === 'boolean' ? (row.ent ? <Check className="w-5 h-5 text-green-500 mx-auto" /> : '-') : row.ent}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Frequently Asked Questions</h2>
            <p className="text-slate-600 dark:text-slate-400">
              Have questions? We're here to help.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <Card 
                key={index} 
                className="cursor-pointer transition-all duration-200"
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-medium text-slate-900 dark:text-white pr-8">{faq.q}</h3>
                  {openFaq === index ? <ChevronUp className="w-5 h-5 text-slate-500" /> : <ChevronDown className="w-5 h-5 text-slate-500" />}
                </div>
                <div 
                  className={classNames(
                    "grid transition-all duration-300 ease-in-out text-slate-600 dark:text-slate-400 overflow-hidden",
                    openFaq === index ? "grid-rows-[1fr] opacity-100 mt-4" : "grid-rows-[0fr] opacity-0"
                  )}
                >
                  <div className="overflow-hidden">
                    {faq.a}
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-slate-600 dark:text-slate-400 mb-4">Still have questions?</p>
            <Button variant="secondary" icon={HelpCircle}>Contact Support</Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SaaSPage;
