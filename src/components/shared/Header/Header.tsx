import './Header.css';

import { useLocation, useNavigate } from "react-router-dom";

import { ToggleButton } from "@/components/shared/ToggleButton/ToggleButton";


const BRAND = "#004EDB";

export function Header() {
  const navigate = useNavigate();
  const location = useLocation();


  const isHistory = location.pathname === "/historico";

  return (
    <header className="main-header sticky top-0 z-40 w-full bg-background/80 backdrop-blur-2xl">
      <nav className="mx-auto flex w-full max-w-xl lg:max-w-6xl items-center justify-between px-5 lg:px-8 py-4">
        <button
          onClick={() => navigate("/")}
          className="flex items-center rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          style={{ outlineColor: BRAND }}
          aria-label="Ir para a página inicial"
        >
          <img src="/atlas-money-logo.svg" alt="Atlas Money" className="h-7 w-auto" />
        </button>

        <div className="flex items-center gap-2">
          <ToggleButton
            onPress={() => navigate("/historico")}
            aria-current={isHistory ? "page" : undefined}
            isSelected={isHistory}
          >
            Histórico
          </ToggleButton>
        </div>
      </nav>
    </header>
  );
}
