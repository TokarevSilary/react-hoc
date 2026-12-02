import { useState, useEffect } from 'react'
import WithTheme from './hoc/withTheme'
import ThemedButton from './components/ThemedButton'
import type { ThemeType } from './types'

const EnhancedButton = WithTheme(ThemedButton);

function App() {
  const [theme, setTheme] = useState<ThemeType>("light");
  useEffect(() => {
    document.body.style.backgroundColor = theme === 'light' ? '#fff' : '#000';
  }, [theme]);

  return (
    <>
      <EnhancedButton theme={theme} setTheme={setTheme} />
    </>
  )
}

export default App
