import { createBrowserRouter, Navigate } from "react-router";
import { BooksPage } from "./pages/BooksPage";
import { CardsPage } from "./pages/CardsPage";
import { StatisticsPage } from "./pages/StatisticsPage";
import { VisitorsPage } from "./pages/VisitorsPage";
import { RootLayout, RouteMessage } from "./RootLayout";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <RouteMessage />,
    children: [
      { index: true, element: <Navigate to="/books" replace /> },
      { path: "books", element: <BooksPage /> },
      { path: "visitors", element: <VisitorsPage /> },
      { path: "cards", element: <CardsPage /> },
      { path: "statistics", element: <StatisticsPage /> },
      { path: "*", element: <RouteMessage missing /> },
    ],
  },
]);
