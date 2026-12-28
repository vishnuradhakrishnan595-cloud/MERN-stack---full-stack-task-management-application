import { createContext, createElement, useContext, useMemo, useState } from "react";

const TaskContext = createContext(null);

const initialTasks = [
	{
		id: 1,
		title: "Build React dashboard",
		description:
			"Create the core dashboard layout and responsive statistics cards.",
		category: "Development",
		priority: "High",
		status: "In Progress",
		dueDate: "2026-12-30",
	},
	{
		id: 2,
		title: "Design task management flow",
		description:
			"Create consistent states for creating, editing and completing tasks.",
		category: "Design",
		priority: "Medium",
		status: "Completed",
		dueDate: "2026-12-26",
	},
	{
		id: 3,
		title: "Learn Express middleware",
		description: "Review authentication and validation middleware patterns.",
		category: "Learning",
		priority: "Medium",
		status: "Pending",
		dueDate: "2027-01-05",
	},
	{
		id: 4,
		title: "Prepare weekly launch plan",
		description:
			"Organize priorities, owners and milestones for the next release.",
		category: "Planning",
		priority: "High",
		status: "Pending",
		dueDate: "2027-01-08",
	},
	{
		id: 5,
		title: "Write product landing page",
		description: "Draft clear marketing content for the upcoming launch.",
		category: "Marketing",
		priority: "Low",
		status: "Completed",
		dueDate: "2026-12-22",
	},
	{
		id: 6,
		title: "Improve mobile navigation",
		description:
			"Test and refine responsive sidebar behavior on small screens.",
		category: "Development",
		priority: "Medium",
		status: "In Progress",
		dueDate: "2027-01-02",
	},
];

export function TaskProvider({ children }) {
	const [tasks, setTasks] = useState(initialTasks);

	const addTask = (task) => {
		setTasks((current) => [{ ...task, id: Date.now() }, ...current]);
	};

	const updateTask = (id, updates) => {
		setTasks((current) =>
			current.map((task) => (task.id === id ? { ...task, ...updates } : task))
		);
	};

	const deleteTask = (id) => {
		setTasks((current) => current.filter((task) => task.id !== id));
	};

	const stats = useMemo(() => {
		const completed = tasks.filter((task) => task.status === "Completed")
			.length;
		const inProgress = tasks.filter((task) => task.status === "In Progress")
			.length;
		const pending = tasks.filter((task) => task.status === "Pending").length;
		return {
			total: tasks.length,
			completed,
			inProgress,
			pending,
			completion: tasks.length
				? Math.round((completed / tasks.length) * 100)
				: 0,
		};
	}, [tasks]);

	const value = useMemo(
		() => ({ tasks, addTask, updateTask, deleteTask, stats }),
		[tasks, stats]
	);

	return createElement(TaskContext.Provider, { value }, children);
}

export default function useTasks() {
	const context = useContext(TaskContext);
	if (!context) throw new Error("useTasks must be used within TaskProvider");
	return context;
}
