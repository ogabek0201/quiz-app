import {lazy} from "react";
import Layout from "./Components/Layout";

const Dashboard = lazy(() => import("./pages/Dashboard"));
const Profile = lazy(() => import("./pages/Profile"));
const Tests = lazy(() => import("./pages/Tests"));
const Results = lazy(() => import("./pages/Results"));
const Balance = lazy(() => import("./pages/Balance"));
const Achievements = lazy(() => import("./pages/Achievements"));

export const routes = [
    {
        path: "/",
        element: <Layout/>,
        children: [
            {index: true, element: <Dashboard/>},
            {path: "tests", element: <Tests/>},
            {path: "profile", element: <Profile/>},
            {path: "results", element: <Results/>},
            {path: "balance", element: <Balance/>},
            {path: "achievements", element: <Achievements/>},
        ],
    },
];
