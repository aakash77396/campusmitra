// React + Tailwind Daily Routine App - Grouped by Day with Creative Headings ✨ + Empty State Jokes + Important Highlight
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const jokes = [
  "No tasks? Netflix and chill mode activated. 🍿",
  "Nothing to do... time to become a philosopher. 🤔",
  "Task list is emptier than my fridge. 🧨",
  "You're either done or procrastinating like a pro! 😎",
  "Aaj toh bilkul kaam ka mann nahi hai. 🛌",
  "Ek bhi task nahi? Shubh kaamnayein! 🎉",
  "Free as a bird 🐦... or lazy as a cat 🐈?",
];

export default function DailyRoutine() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tasks');
    return saved ? JSON.parse(saved) : [];
  });
  const [input, setInput] = useState('');
  const [important, setImportant] = useState(false);
  const [preserve, setPreserve] = useState(false);
  const [joke, setJoke] = useState('');

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const updatedTasks = tasks.filter(task => {
        if (task.preserve) return true;
        const createdTime = new Date(task.timestamp).getTime();
        return now - createdTime < 48 * 60 * 60 * 1000;
      });

      updatedTasks.forEach(task => {
        const createdTime = new Date(task.timestamp).getTime();
        if (!task.expired && now - createdTime > 24 * 60 * 60 * 1000) {
          alert(`⏰ Reminder: Complete task "${task.text}"`);
          task.expired = true;
        }
      });

      setTasks(updatedTasks);
    }, 60000);

    return () => clearInterval(interval);
  }, [tasks]);

  useEffect(() => {
    if (tasks.length === 0) {
      const randomJoke = jokes[Math.floor(Math.random() * jokes.length)];
      setJoke(randomJoke);
    }
  }, []);

  const addTask = () => {
    if (input.trim()) {
      const newTask = {
        text: input.trim(),
        completed: false,
        timestamp: new Date().toISOString(),
        expired: false,
        important: important,
        preserve: preserve
      };
      setTasks([newTask, ...tasks]);
      setInput('');
      setImportant(false);
      setPreserve(false);
    }
  };

  const toggleComplete = index => {
    const updated = [...tasks];
    updated[index].completed = !updated[index].completed;
    setTasks(updated);
  };

  const removeTask = index => {
    const updated = tasks.filter((_, i) => i !== index);
    setTasks(updated);
  };

  const formatDate = dateStr => {
    const date = new Date(dateStr);
    return date.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
  };

  const getDateKey = dateStr => {
    const date = new Date(dateStr);
    return date.toISOString().split('T')[0];
  };

  const groupTasksByDate = () => {
    const groups = {};
    tasks.forEach((task, index) => {
      const dateKey = getDateKey(task.timestamp);
      if (!groups[dateKey]) groups[dateKey] = [];
      groups[dateKey].push({ ...task, index });
    });
    return groups;
  };

  const getHeading = dateKey => {
    const today = getDateKey(new Date());
    const yesterday = getDateKey(new Date(Date.now() - 86400000));
    if (dateKey === today) return '🔥 Today\'s Hustle';
    if (dateKey === yesterday) return '⏳ Yesterday\'s Grind';
    return '📦 Past Missions';
  };

  const groupedTasks = groupTasksByDate();
  const sortedDateKeys = Object.keys(groupedTasks).sort((a, b) => b.localeCompare(a));

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 p-6">
      <motion.h1 
        className="text-3xl md:text-4xl font-extrabold text-center text-purple-500 mb-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        ✨ CampusMitra Daily Flow ✨
      </motion.h1>

      <div className="flex flex-col md:flex-row gap-3 mb-6 justify-center items-center">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="What's your mission today? 💡"
          className="flex-1 max-w-md px-4 py-2 rounded-lg border border-purple-600 bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
        <label className="flex items-center text-sm text-purple-400 gap-2">
          <input type="checkbox" checked={important} onChange={() => setImportant(!important)} className="accent-purple-500" />
          Mark as Important
        </label>
        <label className="flex items-center text-sm text-purple-400 gap-2">
          <input type="checkbox" checked={preserve} onChange={() => setPreserve(!preserve)} className="accent-purple-500" />
          Don’t auto-delete
        </label>
        <button
          onClick={addTask}
          className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded-lg shadow-md transition-transform hover:scale-105"
        >
          Add
        </button>
      </div>

      {tasks.length === 0 && (
        <div className="text-center text-gray-400 mt-16 text-lg animate-pulse">
          {joke}
        </div>
      )}

      {sortedDateKeys.map(dateKey => (
        <div key={dateKey} className="max-w-2xl mx-auto mb-8">
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-xl text-purple-400 font-semibold">{getHeading(dateKey)}</h2>
            <span className="text-sm text-gray-400">{formatDate(dateKey)}</span>
          </div>
          <ul className="space-y-3">
            {groupedTasks[dateKey].map(task => (
              <motion.li
                key={task.index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: task.index * 0.03 }}
                className={`rounded-lg p-4 shadow hover:shadow-lg transition duration-300 ${task.important ? 'bg-gradient-to-r from-pink-500/30 via-purple-600/20 to-indigo-500/30 border border-pink-400' : 'bg-gray-800'}`}
              >
                <div className="flex justify-between items-center">
                  <span className={`text-lg ${task.completed ? 'line-through text-gray-500' : ''}`}>{task.text}</span>
                  <div className="flex items-center gap-2">
                    {task.preserve && (
                      <span className="ml-2 text-xs text-green-400 border border-green-400 rounded px-1 py-0.5">
                        ⏳ Preserved
                      </span>
                    )}
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => toggleComplete(task.index)}
                      className="accent-purple-500 w-4 h-4"
                    />
                    {task.completed && (
                      <button
                        onClick={() => removeTask(task.index)}
                        className="text-red-400 text-sm hover:text-red-500"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                </div>
                <div className="text-xs text-gray-400 mt-2">
                  Added at: {new Date(task.timestamp).toLocaleTimeString()}
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
