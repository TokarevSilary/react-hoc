import type { ThemeType } from "../types";

function ThemedButton({ theme, setTheme }: { theme: ThemeType; setTheme: React.Dispatch<React.SetStateAction<ThemeType>>; }) {
  return (
    <div 
    className={theme === 'light' ? 'wrapper-button light-wrapper' : 'wrapper-button dark-wrapper'}
    >
        <button style={{
            backgroundColor:'#000',
            color:'#fff',
            border: theme === 'light' ? '2px solid #000' : '2px solid #fff',
        }}
        onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
        className={theme === 'light' ? 'themed-button light-button' : 'themed-button dark-button'}
        >
        {theme === 'light' ? 'Переключить тему (сейчас:light)' : 'Переключить тему (сейчас:dark)'}
        </button>
        <div
        className={theme === 'light' ? 'indicator light-text' : 'indicator dark-text'}
        style={{ 
            color: theme === 'light' ? '#000' : '#fff',
            backgroundColor: theme === 'light' ? '#d1d1d1' : '#3b3b3b',
            border:'none',}}>
            Кнопка с темой
        </div>
    </div>
  );
  }

  export default ThemedButton;