import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalTasks: 0,
    completedTasks: 0,
    inProgressTasks: 0,
    overdueTasks: 0,
  });

  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate("/");
    } else {
      fetchDashboardData();
    }
  }, []);

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem("token");
      const headers = { authorization: token };

      // Fetch tasks, projects, and user data in parallel
      const [tasksRes, projectsRes, userRes] = await Promise.all([
        axios.get("http://localhost:5000/api/tasks", { headers }),
        axios.get("http://localhost:5000/api/projects", { headers }),
        axios.get("http://localhost:5000/api/auth/profile", { headers }).catch(() => ({ data: {} })),
      ]);

      setTasks(tasksRes.data);
      setProjects(projectsRes.data);
      setUser(userRes.data);

      // Calculate stats
      const completed = tasksRes.data.filter((t) => t.status === "completed").length;
      const inProgress = tasksRes.data.filter((t) => t.status === "in-progress").length;
      const overdue = tasksRes.data.filter((t) => {
        const dueDate = new Date(t.dueDate);
        return dueDate < new Date() && t.status !== "completed";
      }).length;

      setStats({
        totalTasks: tasksRes.data.length,
        completedTasks: completed,
        inProgressTasks: inProgress,
        overdueTasks: overdue,
      });

      setLoading(false);
    } catch (error) {
      console.error("Failed to load dashboard data", error);
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800";
      case "in-progress":
        return "bg-yellow-100 text-yellow-800";
      case "pending":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getPriorityColor = (dueDate) => {
    const now = new Date();
    const due = new Date(dueDate);
    const daysLeft = Math.ceil((due - now) / (1000 * 60 * 60 * 24));
    
    if (daysLeft < 0) return "text-red-600 font-bold";
    if (daysLeft <= 3) return "text-orange-600 font-semibold";
    return "text-gray-600";
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-2xl font-bold text-gray-800">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white shadow-md px-8 py-4 flex items-center justify-between sticky top-0 z-50">
        <h1 className="text-2xl font-bold text-blue-600">Team Task Manager</h1>
        <div className="flex items-center gap-4">
          <span className="text-gray-700 font-medium">{user?.name || "User"}</span>
          <div className="flex gap-3">
            <button
              onClick={() => navigate("/projects")}
              className="px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
            >
              Projects
            </button>
            <button
              onClick={() => navigate("/tasks")}
              className="px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
            >
              Tasks
            </button>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg transition"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="p-8">
        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-500">
            <div className="text-gray-500 text-sm font-semibold mb-2">Total Tasks</div>
            <div className="text-3xl font-bold text-blue-600">{stats.totalTasks}</div>
          </div>
          <div className="bg-white rounded-lg shadow p-6 border-l-4 border-green-500">
            <div className="text-gray-500 text-sm font-semibold mb-2">Completed</div>
            <div className="text-3xl font-bold text-green-600">{stats.completedTasks}</div>
          </div>
          <div className="bg-white rounded-lg shadow p-6 border-l-4 border-yellow-500">
            <div className="text-gray-500 text-sm font-semibold mb-2">In Progress</div>
            <div className="text-3xl font-bold text-yellow-600">{stats.inProgressTasks}</div>
          </div>
          <div className="bg-white rounded-lg shadow p-6 border-l-4 border-red-500">
            <div className="text-gray-500 text-sm font-semibold mb-2">Overdue</div>
            <div className="text-3xl font-bold text-red-600">{stats.overdueTasks}</div>
          </div>
        </div>

        {/* Projects Section */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Projects</h2>
            <button
              onClick={() => navigate("/projects")}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
            >
              View All
            </button>
          </div>
          {projects.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No projects yet. Create one to get started!</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {projects.slice(0, 3).map((project) => (
                <div key={project._id} className="border rounded-lg p-4 hover:shadow-lg transition">
                  <h3 className="font-bold text-lg text-gray-800">{project.title}</h3>
                  <p className="text-gray-600 text-sm mt-2">{project.description || "No description"}</p>
                  <div className="mt-4 pt-4 border-t">
                    <span className="text-xs text-gray-500">
                      {project.members?.length || 0} members
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Tasks Section */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Recent Tasks</h2>
            <button
              onClick={() => navigate("/tasks")}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
            >
              View All
            </button>
          </div>
          {tasks.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No tasks assigned yet.</p>
          ) : (
            <div className="space-y-3">
              {tasks.slice(0, 5).map((task) => (
                <div key={task._id} className="border rounded-lg p-4 hover:bg-gray-50 transition">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800">{task.title}</h3>
                      <p className="text-sm text-gray-600 mt-1">{task.description || "No description"}</p>
                      {task.assignedTo && (
                        <p className="text-xs text-gray-500 mt-2">
                          Assigned to: {task.assignedTo.name || "Unknown"}
                        </p>
                      )}
                    </div>
                    <div className="text-right ml-4">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(task.status)}`}>
                        {task.status.charAt(0).toUpperCase() + task.status.slice(1)}
                      </span>
                      {task.dueDate && (
                        <p className={`text-xs mt-2 ${getPriorityColor(task.dueDate)}`}>
                          Due: {new Date(task.dueDate).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

