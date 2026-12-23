import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

const App = /^\/admin\/?$/.test(location.pathname)
  ? React.lazy(() => import("./cms/Admin"))
  : React.lazy(() => import("./App"));

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <React.Suspense fallback={null}>
      <App />
    </React.Suspense>
  </React.StrictMode>,
);
