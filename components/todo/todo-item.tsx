"use client"

import * as React from "react"
import { TrashIcon } from "@phosphor-icons/react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import type { Todo } from "@/lib/todo"

function TodoItem({
  todo,
  onToggle,
  onDelete,
  onEdit,
}: {
  todo: Todo
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onEdit: (id: string, text: string) => void
}) {
  const [isEditing, setIsEditing] = React.useState(false)
  const [draft, setDraft] = React.useState(todo.text)
  const inputRef = React.useRef<HTMLInputElement>(null)

  React.useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus()
      inputRef.current?.select()
    }
  }, [isEditing])

  function startEditing() {
    setDraft(todo.text)
    setIsEditing(true)
  }

  function commitEdit() {
    setIsEditing(false)
    onEdit(todo.id, draft)
  }

  function cancelEdit() {
    setIsEditing(false)
    setDraft(todo.text)
  }

  return (
    <div className="group flex items-center gap-2 rounded-md px-1 py-1.5">
      <Checkbox
        checked={todo.completed}
        onCheckedChange={() => onToggle(todo.id)}
        aria-label={todo.completed ? "완료 취소" : "완료로 표시"}
      />

      {isEditing ? (
        <Input
          ref={inputRef}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onBlur={commitEdit}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault()
              commitEdit()
            } else if (event.key === "Escape") {
              event.preventDefault()
              cancelEdit()
            }
          }}
          className="flex-1"
        />
      ) : (
        <span
          onDoubleClick={startEditing}
          className={cn(
            "flex-1 truncate text-sm",
            todo.completed && "text-muted-foreground line-through"
          )}
        >
          {todo.text}
        </span>
      )}

      <Button
        variant="ghost"
        size="icon-sm"
        onClick={() => onDelete(todo.id)}
        aria-label="삭제"
        className="opacity-0 group-hover:opacity-100"
      >
        <TrashIcon />
      </Button>
    </div>
  )
}

export { TodoItem }
