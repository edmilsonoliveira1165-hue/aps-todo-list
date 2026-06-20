import { useState, useEffect } from "react";
import API_URL from "../api";

function Tasks() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [deadline, setDeadline] = useState("");

  const [tasks, setTasks] = useState([]);
  const [editingId, setEditingId] = useState(null);

  async function loadTasks() {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(`${API_URL}/tasks`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      console.log("TAREFAS:", data);

      if (response.ok) {
        setTasks(data.tasks);
      }
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  async function handleAddTask() {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(`${API_URL}/tasks`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title,
          description,
          deadline,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.detail || "Erro ao criar tarefa");
        return;
      }

      alert("Tarefa criada com sucesso!");

      setTitle("");
      setDescription("");
      setDeadline("");

      loadTasks();
    } catch (error) {
      console.error(error);
      alert("Erro ao criar tarefa");
    }
  }

  async function handleUpdateTask() {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `${API_URL}/tasks/${editingId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            title,
            description,
            deadline,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.detail || "Erro ao atualizar tarefa");
        return;
      }

      alert("Tarefa atualizada com sucesso!");

      setTitle("");
      setDescription("");
      setDeadline("");
      setEditingId(null);

      loadTasks();
    } catch (error) {
      console.error(error);
      alert("Erro ao atualizar tarefa");
    }
  }

  async function handleDeleteTask(taskId) {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `${API_URL}/tasks/${taskId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        alert("Erro ao excluir tarefa");
        return;
      }

      alert("Tarefa excluída com sucesso!");

      loadTasks();
    } catch (error) {
      console.error(error);
      alert("Erro ao excluir tarefa");
    }
  }

  return (
  <div className="container">
    <h1>Minhas Tarefas</h1>

    <button
      onClick={() => {
        localStorage.removeItem("token");
        window.location.href = "/";
      }}
    >
      Sair
    </button>

    <br />
    <br />

      <input
        type="text"
        placeholder="Título"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br />
      <br />

      <input
        type="text"
        placeholder="Descrição"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <br />
      <br />

      <input
        type="date"
        value={deadline}
        onChange={(e) => setDeadline(e.target.value)}
      />

      <br />
      <br />

      {editingId ? (
        <button onClick={handleUpdateTask}>
          Salvar Alterações
        </button>
      ) : (
        <button onClick={handleAddTask}>
          Adicionar
        </button>
      )}

      <hr />

      <h2>Lista de Tarefas</h2>

      {tasks.map((task) => (
        <div
  key={task.id}
  className="task-card"
>
          <h3>{task.title}</h3>

          <p>{task.description}</p>

          <p>Prazo: {task.deadline}</p>

          <p>
            Status: {task.completed
              ? "Concluída"
              : "Pendente"}
          </p>

          <button
            onClick={() => {
              setTitle(task.title);
              setDescription(task.description);
              setDeadline(task.deadline);
              setEditingId(task.id);
            }}
          >
            Editar
          </button>

          {" "}

          <button
            onClick={() =>
              handleDeleteTask(task.id)
            }
          >
            Excluir
          </button>

          <hr />
        </div>
      ))}
    </div>
  );
}

export default Tasks;