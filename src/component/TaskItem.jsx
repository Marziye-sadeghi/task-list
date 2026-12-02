export default function TaskItem({ task, toggleDone, deleteTask }) {
  return (
    <tr>
      <td className={task.priority + (task.done ? " done" : "")}>
        <input
          type="checkbox"
          checked={task.done}
          onChange={() => toggleDone(task.id)}
        />
        {task.text}

        <button
          className="deletebtn"
          onClick={() => deleteTask(task.id)}
          aria-label="delete"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            fill="currentColor"
            className="bi bi-trash-fill"
            viewBox="0 0 16 16"
          >
            <path d="M2.5 1a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1H3v9a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V4h.5a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1H3V1zM6.5 3a1 1 0 1 0 0 2h3a1 1 0 1 0 0-2h-3z" />
          </svg>
        </button>
      </td>
    </tr>
  );
}
