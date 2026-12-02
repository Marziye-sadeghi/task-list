import TaskItem from "./TaskItem";

export default function TaskColumn({
  title,
  dotClass,
  priority,
  tasks,
  toggleDone,
  deleteTask,
}) {
  const columnTasks = tasks.filter((t) => t.priority === priority);

  return (
    <div className="task">
      <h3>
        <span className={`dot ${dotClass}`}></span> {title}
      </h3>

      <table>
        <tbody>
          {columnTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              toggleDone={toggleDone}
              deleteTask={deleteTask}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
