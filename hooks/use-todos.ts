"use client"

import * as React from "react"

import { TODO_STORAGE_KEY, type Todo } from "@/lib/todo"

// localStorage 는 React 외부의 저장소이므로 useSyncExternalStore 로 동기화한다.
// - getServerSnapshot: 서버/최초 클라이언트 렌더 모두 고정된 빈 배열을 반환해
//   하이드레이션 불일치를 방지한다.
// - subscribe: 마운트 후(커밋 단계) 최초 1회 localStorage 를 읽어 캐시를 채우고
//   구독자에게 알려 재렌더를 트리거한다.
const EMPTY_TODOS: Todo[] = []

let cachedTodos: Todo[] = EMPTY_TODOS
let hasLoaded = false
const listeners = new Set<() => void>()

function readTodos(): Todo[] {
  try {
    const raw = window.localStorage.getItem(TODO_STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    // 저장된 데이터가 손상된 경우 무시하고 빈 목록으로 시작한다.
    return []
  }
}

function writeTodos(todos: Todo[]) {
  cachedTodos = todos
  try {
    window.localStorage.setItem(TODO_STORAGE_KEY, JSON.stringify(todos))
  } catch {
    // 저장 실패(용량 초과 등)는 무시한다.
  }
  listeners.forEach((listener) => listener())
}

function subscribe(onStoreChange: () => void) {
  listeners.add(onStoreChange)
  if (!hasLoaded) {
    hasLoaded = true
    cachedTodos = readTodos()
    onStoreChange()
  }
  return () => listeners.delete(onStoreChange)
}

function getSnapshot() {
  return cachedTodos
}

function getServerSnapshot() {
  return EMPTY_TODOS
}

export function useTodos() {
  const todos = React.useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  )

  const addTodo = React.useCallback((text: string) => {
    const trimmed = text.trim()
    if (!trimmed) return
    writeTodos([
      { id: crypto.randomUUID(), text: trimmed, completed: false },
      ...cachedTodos,
    ])
  }, [])

  const toggleTodo = React.useCallback((id: string) => {
    writeTodos(
      cachedTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }, [])

  const deleteTodo = React.useCallback((id: string) => {
    writeTodos(cachedTodos.filter((todo) => todo.id !== id))
  }, [])

  const editTodo = React.useCallback((id: string, text: string) => {
    const trimmed = text.trim()
    if (!trimmed) {
      writeTodos(cachedTodos.filter((todo) => todo.id !== id))
      return
    }
    writeTodos(
      cachedTodos.map((todo) =>
        todo.id === id ? { ...todo, text: trimmed } : todo
      )
    )
  }, [])

  return { todos, addTodo, toggleTodo, deleteTodo, editTodo }
}
