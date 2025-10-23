import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { TodoItem } from "@/components/TodoItem";
import { Plus, Sparkles } from "lucide-react";
import { toast } from "sonner";

interface Todo {
  id: string;
  text: string;
  completed: boolean;
}

const celebrationMessages = [
  "Hurray! 🎉",
  "Good job! ⭐",
  "You've got this! 💪",
  "Amazing work! 🌟",
  "Fantastic! 🎊",
  "You're awesome! 🚀",
  "Way to go! 🎈",
  "Super star! ⭐",
];

const Index = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodo, setNewTodo] = useState("");

  const addTodo = () => {
    if (newTodo.trim()) {
      setTodos([
        {
          id: Date.now().toString(),
          text: newTodo,
          completed: false,
        },
        ...todos,
      ]);
      setNewTodo("");
    }
  };

  const toggleTodo = (id: string) => {
    setTodos(
      todos.map((todo) => {
        if (todo.id === id && !todo.completed) {
          // Show celebration message only when completing (not uncompleting)
          const randomMessage = celebrationMessages[Math.floor(Math.random() * celebrationMessages.length)];
          toast.success(randomMessage, {
            duration: 2000,
            className: "text-2xl font-bold",
          });
        }
        return todo.id === id ? { ...todo, completed: !todo.completed } : todo;
      })
    );
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const editTodo = (id: string, newText: string) => {
    setTodos(todos.map((todo) => (todo.id === id ? { ...todo, text: newText } : todo)));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      addTodo();
    }
  };

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 bounce-in">
          <div className="flex items-center justify-center gap-3 mb-2">
            <Sparkles className="h-8 w-8 text-secondary animate-pulse" />
            <h1 className="text-5xl font-bold text-primary">Paw-some Tasks</h1>
            <Sparkles className="h-8 w-8 text-secondary animate-pulse" />
          </div>
          <p className="text-xl text-muted-foreground font-medium">
            Check off your tasks and be amazing! 🌟
          </p>
        </div>

        {/* Add Todo Input */}
        <div className="bg-card p-6 rounded-3xl shadow-xl mb-6 bounce-in">
          <div className="flex gap-3">
            <Input
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="What do you want to do today? 🎯"
              className="flex-1 h-12 text-lg bg-muted border-0 focus-visible:ring-primary rounded-2xl"
            />
            <Button
              onClick={addTodo}
              size="lg"
              className="h-12 px-6 bg-primary hover:bg-primary/90 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              <Plus className="h-5 w-5 mr-2" />
              Add Task
            </Button>
          </div>
        </div>

        {/* Todo List */}
        <div className="space-y-3">
          {todos.length === 0 ? (
            <div className="text-center py-12 bounce-in">
              <p className="text-2xl text-muted-foreground font-medium">
                No tasks yet! Add your first task above 👆
              </p>
            </div>
          ) : (
            todos.map((todo) => (
              <TodoItem
                key={todo.id}
                {...todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onEdit={editTodo}
              />
            ))
          )}
        </div>

        {/* Footer Stats */}
        {todos.length > 0 && (
          <div className="mt-8 text-center bg-card p-4 rounded-2xl shadow-lg bounce-in">
            <p className="text-lg font-medium text-muted-foreground">
              Completed: {todos.filter((t) => t.completed).length} / {todos.length} tasks
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Index;
