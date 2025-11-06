import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { useAuthStore } from "../src/store/useAuthstore";
import { publicRoutes, privateRoutes } from "../src/routes/index";
import LoadingSpinner from "../src/components/LoadingSpinner";
import ProtectedRoute from "../src/routes/ProtectedRoute";

const App = () => {
  const { checkAuth, isCheckingAuth, authUser } = useAuthStore();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  if (isCheckingAuth) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <LoadingSpinner />
        <span className="ml-2">Đang tải...</span>
      </div>
    );
  }
  return (
    <div>
      <BrowserRouter>
        <Routes>
          {publicRoutes.map((layout, index) => (
            <Route key={index} element={layout.element}>
              {layout.children?.map((route, i) => (
                <Route key={i} path={route.path} element={route.element} />
              ))}
            </Route>
          ))}
          {/* Admin Protected */}
          {privateRoutes.map((layout, index) => (
            <Route
              key={index}
              element={
                <ProtectedRoute role="admin">{layout.element}</ProtectedRoute>
              }
            >
              {layout.children?.map((route, i) => (
                <Route key={i} path={route.path} element={route.element} />
              ))}
            </Route>
          ))}
        </Routes>
        <Toaster position="top-right" />
      </BrowserRouter>
    </div>
  );
};

export default App;
