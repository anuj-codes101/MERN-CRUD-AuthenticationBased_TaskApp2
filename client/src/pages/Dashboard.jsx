import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/context/AuthContext";
import api from "@/lib/api";

export default function DashboardPage() {
    const { user, logout, loading: authLoading } = useAuth();
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    // New Task State
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [createMsg, setCreateMsg] = useState("");

    // Search/Filter State
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("all");

    useEffect(() => {
        if (!authLoading && !user) {
            navigate('/login');
            return;
        }

        const fetchTasks = async () => {
            try {
                const res = await api.get('/tasks');
                setTasks(res.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        if (user) {
            fetchTasks();
        }
    }, [user, authLoading, navigate]);

    const handleCreateTask = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('/tasks', { title, description });
            setTasks([res.data, ...tasks]);
            setTitle("");
            setDescription("");
            setCreateMsg("Task created!");
            setTimeout(() => setCreateMsg(""), 3000);
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async (id) => {
        try {
            await api.delete(`/tasks/${id}`);
            setTasks(tasks.filter(t => t._id !== id));
        } catch (err) {
            console.error(err);
        }
    };

    const handleStatusChange = async (id, currentStatus) => {
        const newStatus = currentStatus === 'completed' ? 'pending' : 'completed';
        try {
            const res = await api.put(`/tasks/${id}`, { status: newStatus });
            setTasks(tasks.map(t => t._id === id ? res.data : t));
        } catch (err) {
            console.error(err);
        }
    };

    const filteredTasks = tasks.filter(task => {
        const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase()) ||
            task.description.toLowerCase().includes(search.toLowerCase());
        const matchesFilter = filter === 'all' ? true : task.status === filter;
        return matchesSearch && matchesFilter;
    });

    if (authLoading || loading) {
        return <div className="flex h-screen items-center justify-center">Loading...</div>;
    }

    return (
        <div className="min-h-screen  dark:bg-gray-200">
            <nav className="bg-white shadow p-4 flex justify-between items-center">
                <h1 className="text-xl font-bold">TaskBoard </h1>
                <div className="flex items-center gap-4">
                    <span>Welcome, {user?.name}</span>
                    <Link to="/dashboard/profile">
                        <Button className=" border-2 border-black " variant="ghost" >Profile</Button>
                    </Link>
                    <Button className="" onClick={logout}>Logout</Button>
                </div>
            </nav>

            <div className="container mx-auto p-8 grid grid-cols-1 md:grid-cols-3 gap-8">

                {/* Create Task Column */}
                <div className="md:col-span-1">
                    <Card>
                        <CardHeader>
                            <CardTitle>Create New Task</CardTitle>
                            <CardDescription>Add a new task to your list</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleCreateTask} className="space-y-4">
                                <div>
                                    <Input
                                        placeholder="Task Title"
                                        value={title}
                                        onChange={(e) => setTitle(e.target.value)}
                                        required
                                    />
                                </div>
                                <div>
                                    <Input
                                        placeholder="Description (Optional)"
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                    />
                                </div>
                                <Button type="submit" className="w-full">Add Task</Button>
                                {createMsg && <p className="text-green-500 text-sm text-center">{createMsg}</p>}
                            </form>
                        </CardContent>
                    </Card>
                </div>

                {/* Task List Column */}
                <div className="md:col-span-2 space-y-6">

                    {/* Controls */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
                        <Input
                            placeholder="Search tasks..."
                            className="max-w-xs"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                        <div className="flex gap-2">
                            <Button
                                variant={filter === 'all' ? 'default' : 'outline'}
                                onClick={() => setFilter('all')}
                                size="sm"
                            >
                                All
                            </Button>
                            <Button
                                variant={filter === 'pending' ? 'default' : 'outline'}
                                onClick={() => setFilter('pending')}
                                size="sm"
                            >
                                Pending
                            </Button>
                            <Button
                                variant={filter === 'completed' ? 'default' : 'outline'}
                                onClick={() => setFilter('completed')}
                                size="sm"
                            >
                                Completed
                            </Button>
                        </div>
                    </div>

                    {/* Tasks Grid */}
                    <div className="grid grid-cols-1 gap-4">
                        {filteredTasks.length === 0 ? (
                            <p className="text-center text-gray-500 py-10">No tasks found.</p>
                        ) : (
                            filteredTasks.map(task => (
                                <Card key={task._id} className="w-full">
                                    <CardContent className="p-6 flex items-center justify-between">
                                        <div>
                                            <h3 className={`font-semibold text-lg ${task.status === 'completed' ? 'line-through text-gray-400' : ''}`}>
                                                {task.title}
                                            </h3>
                                            <p className="text-sm text-gray-500">{task.description}</p>
                                            <div className="mt-2">
                                                <span className={`text-xs px-2 py-1 rounded-full ${task.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                                                    }`}>
                                                    {task.status}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="flex gap-2">
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() => handleStatusChange(task._id, task.status)}
                                            >
                                                {task.status === 'completed' ? 'Undo' : 'Complete'}
                                            </Button>
                                            <Button
                                                variant="destructive"
                                                size="sm"
                                                onClick={() => handleDelete(task._id)}
                                            >
                                                Delete
                                            </Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
