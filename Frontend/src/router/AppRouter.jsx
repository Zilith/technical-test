import { Route, Routes } from "react-router-dom";

import { HomePages } from "../pages/HomePages.jsx";
import { FormPages } from "../pages/FormProductPages.jsx";
import { EditProductPages } from "../pages/EditProductPages.jsx";

export const AppRouter = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePages/>} />
        <Route path="/form" element={<FormPages/>} />
        <Route path="/edit/:id" element={<EditProductPages/>} />
      </Routes>
    </>
  )
}
