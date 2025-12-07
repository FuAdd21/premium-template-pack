import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import Button from '../../components/Button';
import Card from '../../components/Card';
import FormInput from '../../components/FormInput';

const Contact = () => {
  return (
    <div className="pt-32 pb-20 animate-fade-in">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
              Get in Touch
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400">
              Have a project in mind? Let's discuss how we can work together.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Contact Info */}
            <div className="space-y-6">
              <Card className="h-full bg-slate-900 text-white border-slate-800">
                <h3 className="text-xl font-bold mb-8">Contact Information</h3>
                <div className="space-y-6">
                  <div className="flex items-start">
                    <Mail className="w-6 h-6 text-primary mr-4 mt-1" />
                    <div>
                      <p className="font-medium text-slate-300">Email</p>
                      <a href="mailto:hello@example.com" className="text-white hover:text-primary transition-colors">hello@example.com</a>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Phone className="w-6 h-6 text-primary mr-4 mt-1" />
                    <div>
                      <p className="font-medium text-slate-300">Phone</p>
                      <a href="tel:+1234567890" className="text-white hover:text-primary transition-colors">+1 (234) 567-890</a>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <MapPin className="w-6 h-6 text-primary mr-4 mt-1" />
                    <div>
                      <p className="font-medium text-slate-300">Location</p>
                      <p className="text-white">San Francisco, CA</p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-12 pt-8 border-t border-slate-800">
                  <p className="text-slate-400 text-sm mb-4">Connect with me</p>
                  <div className="flex space-x-4">
                    {/* Social icons would go here */}
                  </div>
                </div>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="md:col-span-2">
              <Card>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <FormInput label="First Name" placeholder="John" />
                    <FormInput label="Last Name" placeholder="Doe" />
                  </div>
                  <FormInput label="Email Address" type="email" placeholder="john@example.com" />
                  <FormInput label="Subject" placeholder="Project Inquiry" />
                  
                  <div>
                    <label className="block mb-2 text-sm font-medium text-slate-900 dark:text-white">
                      Message
                    </label>
                    <textarea 
                      rows="4"
                      className="bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-primary focus:border-primary block w-full p-2.5 dark:bg-slate-700 dark:border-slate-600 dark:placeholder-slate-400 dark:text-white dark:focus:ring-primary dark:focus:border-primary transition-colors duration-200"
                      placeholder="Tell me about your project..."
                    ></textarea>
                  </div>

                  <Button size="lg" icon={Send} className="w-full sm:w-auto">
                    Send Message
                  </Button>
                </form>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
