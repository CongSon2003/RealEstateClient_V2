import App from "./App.jsx";
import pathRoutes from "./lib/pathRoutes";
import { ForRent, ForSale, Home, News, Project, PublicLayout } from "./pages/public";
const Routes = [
  {
    path: "/",
    element: <App />,
    children: [
      {
        // Public routes
        // "/"
        path: pathRoutes.publics.layout,
        element: <PublicLayout />,
        children: [
          {
            // Home page
            // path: ""
            path: pathRoutes.publics.homepage,
            element: <Home />,
          },
          {
            // Other public routes
            // path: "nha-dat-ban"
            path: pathRoutes.publics.forRent,
            element: <ForRent />,
          },
          {
            // path: "nha-dat-cho-thue"
            path: pathRoutes.publics.forSale,
            element: <ForSale />,
          },
          {
            // path: "du-an"
            path: pathRoutes.publics.project,
            element: <Project />,
          },
          {
            // path: "tin-tuc"
            path: pathRoutes.publics.news,
            element: <News />,
          },
        ],
      },
    ],
  },
];
export default Routes;
