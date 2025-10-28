import { Route, Routes } from "react-router-dom";
import ListPage from "./pages/list";
import React from "react";
import IndexPage from "./pages/index";
import Collection from "./pages/collection";

const AppRoute = () => {
    return (
        <Routes>
            <Route path="/" element={<IndexPage />} />
            <Route path="/list" element={<ListPage />} />
            <Route path="/collection" element={<Collection/>} />
        </Routes>
    );
};

export default AppRoute;