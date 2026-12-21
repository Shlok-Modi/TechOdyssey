import { RouterProvider } from "react-router"
import { router } from "./routes"

export default function CinematicApp() {
  return <RouterProvider router={router} />
}
