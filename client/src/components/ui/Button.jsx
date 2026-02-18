import { motion } from 'framer-motion';
import clsx from 'clsx';
import { Loader2 } from 'lucide-react';

const Button = ({
    children,
    variant = 'primary',
    className,
    isLoading,
    ...props
}) => {
    const baseStyles = 'inline-flex items-center justify-center px-4 py-2 font-medium rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

    const variants = {
        primary: 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 hover:scale-[1.02] active:scale-[0.98] focus:ring-purple-500',
        secondary: 'bg-white/10 text-white hover:bg-white/20 hover:scale-[1.02] active:scale-[0.98] focus:ring-white/50 backdrop-blur-sm',
        ghost: 'text-gray-300 hover:text-white hover:bg-white/5',
        danger: 'bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-lg shadow-red-500/30 hover:shadow-red-500/50 hover:scale-[1.02]'
    };

    return (
        <motion.button
            whileTap={{ scale: 0.98 }}
            className={clsx(baseStyles, variants[variant], className)}
            disabled={isLoading}
            {...props}
        >
            {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
            {children}
        </motion.button>
    );
};

export default Button;
