import { motion } from 'framer-motion';
import clsx from 'clsx';

const Card = ({ children, className, ...props }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={clsx(
                'bg-slate-900/50 border border-slate-700/50 backdrop-blur-xl rounded-2xl shadow-xl overflow-hidden',
                className
            )}
            {...props}
        >
            {children}
        </motion.div>
    );
};

export default Card;
