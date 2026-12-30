import { lazy } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./components/layout/Layout.jsx";
import PageError from "./components/layout/PageError.jsx";
import Home from "./pages/Home.jsx";
import PrivateRoute from "./routes/PrivateRoute.jsx";

const Booking = lazy(() => import("./pages/Booking.jsx"));
const BookingStatus = lazy(() => import("./pages/BookingStatus.jsx"));
const ErrorPage = lazy(() => import("./pages/ErrorPage.jsx"));
const Login = lazy(() => import("./pages/Login.jsx"));
const Profile = lazy(() => import("./pages/Profile.jsx"));
const Signup = lazy(() => import("./pages/Signup.jsx"));
const VerifyEmail = lazy(() => import("./pages/VerifyEmail.jsx"));

const router = createBrowserRouter([
    {
        element: <Layout />,
        children: [
            {
                errorElement: <PageError />,
                children: [
                    { path: "/", element: <Home /> },
                    { path: "/booking", element: <Booking /> },
                    { path: "/signup", element: <Signup /> },
                    { path: "/login", element: <Login /> },
                    { path: "/verify-email/:userId", element: <VerifyEmail /> },
                    {
                        path: "/profile",
                        element: (
                            <PrivateRoute>
                                <Profile />
                            </PrivateRoute>
                        ),
                    },
                    { path: "/booking-status/:token", element: <BookingStatus /> },
                    { path: "*", element: <ErrorPage /> },
                ],
            },
        ],
    },
]);

export default function App() {
    // Keep navigation in the same render as auth state changes, so logout does not trip PrivateRoute.
    return <RouterProvider router={router} useTransitions={false} />;
}
