import { useTheme } from "@/hooks/useTheme";
import { MoonIcon, SunIcon } from "@phosphor-icons/react";
import { useNavigate } from "react-router-dom"
import { Button } from "./Button";

export function Header() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  
  
  return (
    <header className="flex px-5 py-4 bg-background/80 backdrop-blur-2xl border-b border-border">
      <nav className="flex w-full justify-between">
        <img src="/atlas-money-logo.svg" onClick={() => void navigate('/')} />
        <button onClick={() => void navigate('/resultado')}>Resultados</button>
        <Button variant="primary" icon={theme === 'light' ? MoonIcon : SunIcon } onClick={toggleTheme } />
      </nav>
    </header>
  )
}