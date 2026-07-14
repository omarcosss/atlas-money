import { Outlet } from "react-router-dom";

import { Header } from "./Header";


export function RootLayout() {
  return (
    <div className=" ">
      <Header />
      <div className="flex flex-1 px-8 py-3">
        <Outlet/>
      </div>
    </div>
  )
}