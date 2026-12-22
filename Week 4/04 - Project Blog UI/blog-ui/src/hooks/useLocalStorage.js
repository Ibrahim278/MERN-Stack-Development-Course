import { useEffect, useState } from 'react'

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const storedValue = window.localStorage.getItem(key)
      if (storedValue === null) {
        return initialValue
      }

      const parsedValue = JSON.parse(storedValue)
      return Array.isArray(initialValue) && !Array.isArray(parsedValue)
        ? initialValue
        : parsedValue
    } catch (error) {
      console.error(`Could not read "${key}" from local storage.`, error)
      return initialValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.error(`Could not save "${key}" to local storage.`, error)
    }
  }, [key, value])

  return [value, setValue]
}
