import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Trash2, Edit2, Check, PawPrint } from "lucide-react";
import { cn } from "@/lib/utils";

interface TodoItemProps {
  id: string;
  text: string;
  completed: boolean;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newText: string) => void;
}

export const TodoItem = ({ id, text, completed, onToggle, onDelete, onEdit }: TodoItemProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(text);

  const handleEdit = () => {
    if (editText.trim()) {
      onEdit(id, editText);
      setIsEditing(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleEdit();
    } else if (e.key === "Escape") {
      setEditText(text);
      setIsEditing(false);
    }
  };

  return (
    <div className="group flex items-center gap-3 bg-card p-4 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] bounce-in">
      <div className="flex-shrink-0">
        <Checkbox
          id={id}
          checked={completed}
          onCheckedChange={() => onToggle(id)}
          className="h-6 w-6 rounded-full border-2 data-[state=checked]:bg-success data-[state=checked]:border-success"
        />
      </div>
      
      <PawPrint className={cn(
        "flex-shrink-0 h-6 w-6 transition-all duration-300",
        completed ? "text-success" : "text-primary"
      )} />

      <div className="flex-1 min-w-0">
        {isEditing ? (
          <Input
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={handleEdit}
            autoFocus
            className="h-8 bg-muted border-primary"
          />
        ) : (
          <label
            htmlFor={id}
            className={cn(
              "text-lg font-medium cursor-pointer transition-all duration-300 break-words",
              completed && "line-through text-muted-foreground"
            )}
          >
            {text}
          </label>
        )}
      </div>

      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        {isEditing ? (
          <Button
            size="icon"
            variant="ghost"
            onClick={handleEdit}
            className="h-8 w-8 text-success hover:bg-success/20"
          >
            <Check className="h-4 w-4" />
          </Button>
        ) : (
          <Button
            size="icon"
            variant="ghost"
            onClick={() => setIsEditing(true)}
            className="h-8 w-8 text-accent hover:bg-accent/20"
          >
            <Edit2 className="h-4 w-4" />
          </Button>
        )}
        
        <Button
          size="icon"
          variant="ghost"
          onClick={() => onDelete(id)}
          className="h-8 w-8 text-destructive hover:bg-destructive/20"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};
