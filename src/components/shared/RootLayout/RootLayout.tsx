import { Outlet } from "react-router-dom";

import { Header } from "@/components/shared/Header/Header";


export function RootLayout() {
  return (
    <div className="flex flex-col flex-1">
      <Header />
      <Outlet/>
    </div>
  )
}