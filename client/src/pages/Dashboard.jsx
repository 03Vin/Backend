import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import { LogOut, Plus, Trash2, CheckCircle, Circle, LayoutDashboard, ListTodo, Activity } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Card from '../components/ui/Card';

const Dashboard = () => {
    const { user, logout } = useAuth();
    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState('');
    const [isLoading, setIsLoading] = useState(true);

    const fetchTasks = async () => {
        try {
            const { data } = await api.get('/tasks');
            setTasks(data);
        } catch (error) {
            console.error(error);
            toast.error('Failed to fetch tasks');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const handleAddTask = async (e) => {
        e.preventDefault();
        if (!newTask.trim()) return;

        try {
            const { data } = await api.post('/tasks', { title: newTask });
            setTasks([...tasks, data]);
            setNewTask('');
            toast.success('Task added successfully');
        } catch (error) {
            toast.error('Failed to add task');
        }
    };

    const handleDeleteTask = async (id) => {
        try {
            await api.delete(`/tasks/${id}`);
            setTasks(tasks.filter((task) => task._id !== id));
            toast.success('Task deleted');
        } catch (error) {
            toast.error('Failed to delete task');
        }
    };

    const handleToggleStatus = async (task) => {
        try {
            const newStatus = task.status === 'completed' ? 'pending' : 'completed';
            const { data } = await api.put(`/tasks/${task._id}`, { status: newStatus });
            setTasks(tasks.map((t) => (t._id === task._id ? data : t)));
        } catch (error) {
            toast.error('Failed to update task');
        }
    };

    const pendingCount = tasks.filter(t => t.status !== 'completed').length;
    const completedCount = tasks.filter(t => t.status === 'completed').length;
    const completionRate = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

    return (
        <div className="min-h-screen bg-transparent">
            {/* Navbar */}
            <nav className="fixed top-0 w-full z-50 glass-panel border-b border-white/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center space-x-2">
                            <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-2 rounded-lg">
                                <LayoutDashboard className="w-5 h-5 text-white" />
                            </div>
                            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
                                TaskFlow
                            </span>
                        </div>
                        <div className="flex items-center space-x-4">
                            <div className="hidden sm:flex flex-col items-end">
                                <span className="text-sm font-medium text-white">{user?.username}</span>
                                <span className="text-xs text-gray-400 capitalize">{user?.role}</span>
                            </div>
                            <Button onClick={logout} variant="ghost" className="!p-2">
                                <LogOut className="w-5 h-5" />
                            </Button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <StatCard
                        title="Total Tasks"
                        value={tasks.length}
                        icon={<ListTodo className="w-6 h-6 text-blue-400" />}
                        delay={0}
                    />
                    <StatCard
                        title="Pending"
                        value={pendingCount}
                        icon={<Circle className="w-6 h-6 text-yellow-400" />}
                        delay={0.1}
                    />
                    <StatCard
                        title="Completed"
                        value={completedCount}
                        subValue={`${completionRate}% Rate`}
                        icon={<Activity className="w-6 h-6 text-green-400" />}
                        delay={0.2}
                    />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Create Task Section */}
                    <div className="lg:col-span-1">
                        <Card className="sticky top-24 p-6">
                            <h2 className="text-lg font-semibold text-white mb-4">Create New Task</h2>
                            <form onSubmit={handleAddTask}>
                                <Input
                                    placeholder="What needs to be done?"
                                    value={newTask}
                                    onChange={(e) => setNewTask(e.target.value)}
                                    className="mb-4"
                                />

                                <Button type="submit" variant="primary" className="w-full">
                                    <Plus className="w-5 h-5 mr-2" />
                                    Add Task
                                </Button>
                            </form>
                        </Card>
                    </div>

                    {/* Task List Section */}
                    <div className="lg:col-span-2">
                        <Card className="p-6">
                            <h2 className="text-lg font-semibold text-white mb-6">Your Tasks</h2>

                            {isLoading ? (
                                <div className="flex justify-center py-10">
                                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500" />
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    <AnimatePresence mode="popLayout">
                                        {tasks.length === 0 ? (
                                            <motion.div
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                exit={{ opacity: 0 }}
                                                className="text-center py-12"
                                            >
                                                <p className="text-gray-400">No tasks yet. Start by adding one!</p>
                                            </motion.div>
                                        ) : (
                                            tasks.map((task) => (
                                                <TaskItem
                                                    key={task._id}
                                                    task={task}
                                                    onToggle={() => handleToggleStatus(task)}
                                                    onDelete={() => handleDeleteTask(task._id)}
                                                />
                                            ))
                                        )}
                                    </AnimatePresence>
                                </div>
                            )}
                        </Card>
                    </div>
                </div>
            </main>
        </div>
    );
};

const StatCard = ({ title, value, subValue, icon, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay }}
        className="bg-slate-900/40 backdrop-blur-md border border-white/5 p-6 rounded-2xl"
    >
        <div className="flex items-center justify-between">
            <div>
                <p className="text-sm font-medium text-gray-400">{title}</p>
                <p className="text-3xl font-bold text-white mt-1">{value}</p>
                {subValue && <p className="text-xs text-green-400 mt-1">{subValue}</p>}
            </div>
            <div className="p-3 bg-white/5 rounded-xl">{icon}</div>
        </div>
    </motion.div>
);

const TaskItem = ({ task, onToggle, onDelete }) => (
    <motion.div
        layout
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 20 }}
        className="group flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl transition-all"
    >
        <div className="flex items-center space-x-4">
            <button
                onClick={onToggle}
                className={`focus:outline-none transition-colors ${task.status === 'completed' ? 'text-green-500' : 'text-gray-400 hover:text-purple-400'
                    }`}
            >
                {task.status === 'completed' ? (
                    <CheckCircle className="w-6 h-6" />
                ) : (
                    <Circle className="w-6 h-6" />
                )}
            </button>
            <span className={`text-sm sm:text-base ${task.status === 'completed' ? 'line-through text-gray-500' : 'text-gray-200'
                }`}>
                {task.title}
            </span>
        </div>
        <button
            onClick={onDelete}
            className="text-gray-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all p-2 rounded-full hover:bg-white/5"
        >
            <Trash2 className="w-4 h-4" />
        </button>
    </motion.div>
);

export default Dashboard;
