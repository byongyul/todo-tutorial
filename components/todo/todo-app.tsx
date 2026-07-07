"use client"

import { useTodos } from "@/hooks/use-todos"
import { TodoInput } from "@/components/todo/todo-input"
import { TodoItem } from "@/components/todo/todo-item"

function TodoApp() {
  const { todos, addTodo, toggleTodo, deleteTodo, editTodo } = useTodos()

  return (
    <div className="flex flex-col gap-4">
      <TodoInput onAdd={addTodo} />

      {todos.length === 0 ? (
        <p className="text-sm text-muted-foreground">할 일이 없습니다.</p>
      ) : (
        <div className="flex flex-col divide-y divide-border">
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
              onEdit={editTodo}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export { TodoApp }
