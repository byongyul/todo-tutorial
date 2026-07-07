"use client"

import * as React from "react"

import { Input } from "@/components/ui/input"

function TodoInput({ onAdd }: { onAdd: (text: string) => void }) {
  const [value, setValue] = React.useState("")

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!value.trim()) return
    onAdd(value)
    setValue("")
  }

  return (
    <form onSubmit={handleSubmit}>
      <Input
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="할 일을 입력하고 Enter"
        aria-label="새 할 일"
      />
    </form>
  )
}

export { TodoInput }
