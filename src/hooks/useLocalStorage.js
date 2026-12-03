
import { useState, useEffect } from 'react'

function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = localStorage.getItem(key)
      const parsed = item !== null ? JSON.parse(item) : initialValue

      return Array.isArray(parsed) ? parsed : initialValue
    } catch (error) {
      console.error('Error leyendo localStorage:', error)
      return initialValue
    }
  })

  useEffect(() => {
    console.log('GUARDANDO EN LOCALSTORAGE:', storedValue)

    try {
      localStorage.setItem(key, JSON.stringify(storedValue))
    } catch (error) {
      console.error('Error guardando localStorage:', error)
    }
  }, [key, storedValue])

  return [storedValue, setStoredValue]
}

export default useLocalStorage
