import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight, Zap, Shield, Layout } from 'lucide-react';

const Landing = () => {
    return (
        <div className="min-h-screen flex flex-col">
            {/* Navigation */}
            <nav className="p-6 flex justify-between items-center max-w-7xl mx-auto w-full">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600"
                >
                    TaskFlow
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-x-4"
                >
                    <Link to="/login" className="text-gray-300 hover:text-white transition-colors">Login</Link>
                    <Link to="/register" className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-all backdrop-blur-sm">
                        Get Started
                    </Link>
                </motion.div>
            </nav>

            {/* Hero Section */}
            <main className="flex-grow flex items-center justify-center px-4">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="space-y-6"
                    >
                        <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                            Manage Tasks with <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
                                Superpowers
                            </span>
                        </h1>
                        <p className="text-xl text-gray-400 max-w-lg">
                            A modern, scalable task management solution tailored for efficiency.
                            Experience the next generation of productivity tools.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <Link to="/register" className="inline-flex items-center justify-center px-8 py-3 text-lg font-medium text-white bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 transition-all hover:scale-105">
                                Start for Free <ArrowRight className="ml-2 w-5 h-5" />
                            </Link>
                            <a href="#features" className="inline-flex items-center justify-center px-8 py-3 text-lg font-medium text-white bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-all backdrop-blur-sm">
                                Learn More
                            </a>
                        </div>

                        <div className="pt-8 flex items-center gap-6 text-sm text-gray-500">
                            <div className="flex items-center gap-2">
                                <CheckCircle className="w-4 h-4 text-green-500" /> Free Forever
                            </div>
                            <div className="flex items-center gap-2">
                                <CheckCircle className="w-4 h-4 text-green-500" /> No Credit Card
                            </div>
                        </div>
                    </motion.div>

                    {/* Abstract Visual */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative hidden lg:block"
                    >
                        <div className="absolute top-0 left-0 w-72 h-72 bg-purple-500/30 rounded-full blur-3xl mix-blend-screen animate-pulse" />
                        <div className="absolute bottom-0 right-0 w-72 h-72 bg-pink-500/30 rounded-full blur-3xl mix-blend-screen animate-pulse" style={{ animationDelay: '1s' }} />

                        <div className="relative z-10 bg-slate-900/50 border border-slate-700/50 backdrop-blur-xl rounded-2xl p-6 shadow-2xl rotate-[-2deg] hover:rotate-0 transition-transform duration-500">
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex gap-2">
                                    <div className="w-3 h-3 rounded-full bg-red-500" />
                                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                                    <div className="w-3 h-3 rounded-full bg-green-500" />
                                </div>
                            </div>
                            <div className="space-y-3">
                                {[1, 2, 3].map((i) => (
                                    <div key={i} className="h-16 rounded-lg bg-white/5 border border-white/5 animate-pulse" />
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </main>

            {/* Features Grid */}
            <section id="features" className="py-20 bg-black/20 backdrop-blur-sm">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center mb-12">Why Choose TaskFlow?</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <FeatureCard
                            icon={<Zap className="w-8 h-8 text-yellow-400" />}
                            title="Lightning Fast"
                            description="Built with the latest tech stack ensuring instant interactions."
                        />
                        <FeatureCard
                            icon={<Shield className="w-8 h-8 text-blue-400" />}
                            title="Secure by Design"
                            description="Enterprise-grade security with JWT authentication and encryption."
                        />
                        <FeatureCard
                            icon={<Layout className="w-8 h-8 text-purple-400" />}
                            title="Beautiful Interface"
                            description="A stunning, intuitive interface that makes work a joy."
                        />
                    </div>
                </div>
            </section>
        </div>
    );
};

const FeatureCard = ({ icon, title, description }) => (
    <motion.div
        whileHover={{ y: -5 }}
        className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
    >
        <div className="mb-4 p-3 bg-white/5 rounded-lg inline-block">{icon}</div>
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-gray-400">{description}</p>
    </motion.div>
);

export default Landing;
