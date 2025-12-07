import React from 'react';
import { CheckCircle, TrendingUp, Shield, Zap, ArrowRight, Star } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';

const BusinessLanding = () => {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-slate-50 dark:bg-slate-900">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-8">
            Grow your business <br />
            <span className="text-primary">faster than ever.</span>
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto mb-10">
            The all-in-one platform to automate your workflow, analyze your data, and scale your operations without the headache.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" icon={ArrowRight}>Start Free Trial</Button>
            <Button variant="outline" size="lg">Schedule Demo</Button>
          </div>
          <div className="mt-12 text-sm text-slate-500 font-medium">
            No credit card required · 14-day free trial · Cancel anytime
          </div>
        </div>
      </section>

      {/* Trusted By */}
      <section className="py-10 border-y border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <div className="container mx-auto px-4">
          <p className="text-center text-sm font-semibold text-slate-500 uppercase tracking-wider mb-8">
            Trusted by industry leaders
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            {['Acme Corp', 'Global Tech', 'Nebula', 'Fox Run', 'Circle'].map((brand) => (
              <span key={brand} className="text-xl font-bold text-slate-900 dark:text-white">{brand}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Everything you need to scale</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Our platform provides a comprehensive suite of tools designed to help you succeed in today's competitive market.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: TrendingUp, title: 'Advanced Analytics', desc: 'Gain deep insights into your performance with real-time data visualization.' },
              { icon: Shield, title: 'Enterprise Security', desc: 'Bank-grade encryption and security protocols to keep your data safe.' },
              { icon: Zap, title: 'Lightning Fast', desc: 'Optimized for speed and performance, ensuring zero downtime for your users.' },
            ].map((feature, index) => (
              <Card key={index} className="text-center p-8">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 text-primary mb-6">
                  <feature.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{feature.title}</h3>
                <p className="text-slate-600 dark:text-slate-400">{feature.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-slate-50 dark:bg-slate-800/50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-slate-900 dark:text-white mb-16">
            Loved by thousands of businesses
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="bg-white dark:bg-slate-800">
                <div className="flex text-yellow-400 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-slate-600 dark:text-slate-300 mb-6 italic">
                  "This platform has completely transformed how we operate. The efficiency gains have been remarkable."
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 mr-3"></div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm">Jane Doe</h4>
                    <p className="text-xs text-slate-500">CEO, TechStart</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-r from-primary to-secondary rounded-3xl p-12 text-center text-white shadow-2xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to get started?</h2>
            <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
              Join thousands of satisfied customers who are already growing their business with our platform.
            </p>
            <Button size="lg" className="bg-white text-primary hover:bg-slate-100 border-none shadow-lg">
              Get Started Now
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BusinessLanding;
