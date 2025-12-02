import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./global.scss";
import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import store, { persistor } from "./store/store";
import PageLoaderProvider from "./context/PageLoader";
import AuthLayout from "./pages/authentication/Layout";
import SignInPage from "./pages/authentication/SignInPage";
import ProtectedRoute from "./pages/RouteGuard";
import DashboardLayout from "./pages/dashboard/Layout";
import UsersPage from "./pages/dashboard/Users/pages/UsersPage";
import UsersLayoutPage from "./pages/dashboard/Users/UsersLayoutPage";
import UserDetailsPage from "./pages/dashboard/Users/pages/userDetails/UserDetailsPage";
import GeneralInformation from "./pages/dashboard/Users/pages/userDetails/pages/GeneralInformation";
import ErrorPage from "./pages/ErrorPage";
import DashboardErrorPage from "./pages/dashboard/DashboardErrorPage";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";

const router = createBrowserRouter([
  {
    path: "/auth",
    element: <AuthLayout />,
    children: [
      {
        path: "login",
        element: <SignInPage />,
      },
    ],
  },
  {
    index: true,
    element: <Navigate to="/users" replace />,
  },
  {
    element: (
      <ProtectedRoute>
        <DashboardLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: "/users",
        element: <UsersLayoutPage />,
        children: [
          {
            index: true,
            element: <UsersPage />,
          },
          {
            path: ":id",
            element: <UserDetailsPage />,
            children: [
              {
                index: true,
                element: <Navigate to="general-information" replace />,
              },
              {
                path: "general-information",
                element: <GeneralInformation />,
              },
            ],
          },
        ],
      },
      {
        path: "*",
        element: <DashboardErrorPage />,
      },
    ],
  },
  {
    path: "*",
    element: <ErrorPage />,
  },
]);

const queryClientInstance = new QueryClient();
createRoot(document.getElementById("root")!).render(

  <StrictMode>
    <Provider store={store}>
      <PersistGate persistor={persistor} loading={null}>
        <QueryClientProvider client={queryClientInstance}>
          <PageLoaderProvider>
            <RouterProvider router={router} />
          </PageLoaderProvider>
        </QueryClientProvider>
      </PersistGate>
    </Provider>
  </StrictMode>
);
