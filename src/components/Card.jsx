import React from 'react';
import { classNames } from '../utils/helpers';

const Card = ({ children, className, hover = true, glass = false, ...props }) => {
  return (
    <div
      className={classNames(
        'rounded-xl border p-6 transition-all duration-300',
        glass 
          ? 'bg-white/70 backdrop-blur-lg border-white/20 dark:bg-slate-800/50 dark:border-slate-700/50' 
          : 'bg-white border-slate-100 dark:bg-slate-800 dark:border-slate-700',
        hover && 'hover:shadow-xl hover:-translate-y-1 hover:border-primary/30 dark:hover:border-primary/30',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
