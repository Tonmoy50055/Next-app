import { Button } from '@/components/tiptap-ui-primitive/button'

// --- Icons ---
import { MoonStarIcon } from '@/components/tiptap-icons/moon-star-icon'
import { SunIcon } from '@/components/tiptap-icons/sun-icon'
import { useEffect, useState } from 'react'

export function ThemeToggle() {
  // ✅ light mode by default
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false)

  // ✅ force light mode on first load
  useEffect(() => {
    document.documentElement.classList.remove('dark')
  }, [])

  // ✅ toggle dark class only when user clicks
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode)
  }, [isDarkMode])

  const toggleDarkMode = () => setIsDarkMode((prev) => !prev)

  return (
    <Button
      onClick={toggleDarkMode}
      aria-label={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
      data-style='ghost'
    >
      {isDarkMode ? (
        <MoonStarIcon className='tiptap-button-icon' />
      ) : (
        <SunIcon className='tiptap-button-icon' />
      )}
    </Button>
  )
}
