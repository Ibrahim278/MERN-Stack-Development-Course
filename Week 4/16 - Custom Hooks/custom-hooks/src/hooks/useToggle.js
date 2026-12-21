import { useState } from 'react'

export function useToggle(initialValue = false) {
  const [isOn, setIsOn] = useState(initialValue)

  const toggle = () => setIsOn((currentValue) => !currentValue)
  const turnOn = () => setIsOn(true)
  const turnOff = () => setIsOn(false)

  return { isOn, toggle, turnOn, turnOff }
}
