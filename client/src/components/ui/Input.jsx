import clsx from 'clsx';
import { forwardRef } from 'react';

const Input = forwardRef(({ label, className, error, ...props }, ref) => {
    return (
        <div className="w-full">
            {label && (
                <label className="block mb-2 text-sm font-medium text-gray-300">
                    {label}
                </label>
            )}
            <input
                ref={ref}
                className={clsx(
                    'w-full px-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-lg',
                    'text-white placeholder-slate-400',
                    'focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500',
                    'transition-all duration-200 backdrop-blur-sm',
                    error && 'border-red-500 focus:ring-red-500',
                    className
                )}
                {...props}
            />
            {error && <p className="mt-1 text-sm text-red-400">{error}</p>}
        </div>
    );
});

Input.displayName = 'Input';
export default Input;
