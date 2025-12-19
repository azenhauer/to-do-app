import React, { useState } from 'react';

// 1. Move interfaces OUTSIDE the function. 
// They are blueprints, not active code.
interface TaskItem {
  id: number;
  title: string;
  completed: boolean;
  expirationDate: Date;
}

function TaskManager() {
  // 2. Define state normally. 
  // We use the TaskItem interface to tell useState what to expect.
  const [tasks, setTasks] = useState<TaskItem[]>([]);

  const addTask = () => {
    const newTask: TaskItem = {
      id: Date.now(),
      title: "New Task",
      completed: false,
      expirationDate: new Date()
    };

    
    setTasks([...tasks, newTask]);
  };

  // 3. Updating an item in React state
  const completeTask = (id: number) => {
    // We create a NEW array where the specific task is updated
    const updatedTasks = tasks.map(t => 
      t.id === id ? { ...t, completed: true } : t
    );
    setTasks(updatedTasks);
  };

  return (
    <div>
      <button onClick={addTask}>Add Task</button>
      {tasks.map((task) => (
        <div key={task.id} style={{ opacity: task.completed ? 0.5 : 1 }}>
          <h1>
            <label htmlFor="task">inserrt the task</label>
            <input type='text'> </input>
            {task.title}</h1>
          <button onClick={() => completeTask(task.id)}>
            {task.completed ? "Done!" : "Complete"}
          </button>
        </div>
      ))}
    </div>
  );
}

export default TaskManager