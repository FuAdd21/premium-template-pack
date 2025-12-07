import React from 'react';
import { Rocket, Github, Twitter, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
      <div className="mx-auto w-full max-w-screen-xl p-4 py-6 lg:py-8">
        <div className="md:flex md:justify-between">
          <div className="mb-6 md:mb-0">
            <a href="/" className="flex items-center space-x-3 rtl:space-x-reverse">
              <div className="p-1.5 bg-gradient-to-br from-primary to-secondary rounded-lg">
                <Rocket className="w-5 h-5 text-white" />
              </div>
              <span className="self-center text-2xl font-bold whitespace-nowrap bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300">
                PremiumUI
              </span>
            </a>
            <p className="mt-4 text-slate-500 dark:text-slate-400 max-w-xs text-sm">
              Crafting beautiful digital experiences with modern technologies. Built for developers, by developers.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:gap-6 sm:grid-cols-3">
            <div>
              <h2 className="mb-6 text-sm font-semibold text-slate-900 uppercase dark:text-white">Resources</h2>
              <ul className="text-slate-500 dark:text-slate-400 font-medium">
                <li className="mb-4">
                  <a href="#" className="hover:text-primary transition-colors">Documentation</a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">Tailwind CSS</a>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="mb-6 text-sm font-semibold text-slate-900 uppercase dark:text-white">Follow us</h2>
              <ul className="text-slate-500 dark:text-slate-400 font-medium">
                <li className="mb-4">
                  <a href="#" className="hover:text-primary transition-colors">Github</a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">Discord</a>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="mb-6 text-sm font-semibold text-slate-900 uppercase dark:text-white">Legal</h2>
              <ul className="text-slate-500 dark:text-slate-400 font-medium">
                <li className="mb-4">
                  <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">Terms &amp; Conditions</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <hr className="my-6 border-slate-200 sm:mx-auto dark:border-slate-700 lg:my-8" />
        <div className="sm:flex sm:items-center sm:justify-between">
          <span className="text-sm text-slate-500 sm:text-center dark:text-slate-400">
            © 2025 <a href="/" className="hover:underline">PremiumUI™</a>. All Rights Reserved.
          </span>
          <div className="flex mt-4 sm:justify-center sm:mt-0 space-x-5">
            <a href="#" className="text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors">
              <Github className="w-4 h-4" />
              <span className="sr-only">GitHub account</span>
            </a>
            <a href="#" className="text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors">
              <Twitter className="w-4 h-4" />
              <span className="sr-only">Twitter page</span>
            </a>
            <a href="#" className="text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors">
              <Linkedin className="w-4 h-4" />
              <span className="sr-only">LinkedIn account</span>
            </a>
            <a href="#" className="text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors">
              <Mail className="w-4 h-4" />
              <span className="sr-only">Email</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
