import { Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import DefaultLayout from "../Layouts/DefaultLayout";
import Loading from "../Components/Loading";
import { Home } from "./lazyComponents";

const AppRoutes = () => {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route path="/" element={<DefaultLayout />}>
          <Route index element={<Home />} />
        </Route>
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
