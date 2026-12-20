import { useState } from 'react'

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const savedValue = localStorage.getItem(key)

    if (savedValue !== null) {
      try {
        return JSON.parse(savedValue)
      } catch {
        return initialValue
      }
    }

    return initialValue
  })

  const updateValue = (nextValue) => {
    setValue((currentValue) => {
      const resolvedValue =
        typeof nextValue === 'function' ? nextValue(currentValue) : nextValue

      localStorage.setItem(key, JSON.stringify(resolvedValue))
      return resolvedValue
    })
  }

  return [value, updateValue]
}
