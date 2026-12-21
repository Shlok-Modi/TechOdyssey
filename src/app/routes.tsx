import { createBrowserRouter, Outlet } from "react-router"
import Landing from "../landing/Landing"
import ArenaPage from "../landing/ArenaPage"
import FaqPage from "../landing/FaqPage"
import ContactPage from "../landing/ContactPage"
import NotFoundPage from "../landing/NotFoundPage"
import PageTransition from "../landing/PageTransition"

// Landing-only build. The previous sub-pages (src/app/pages.tsx, Layout.tsx)
// are kept on disk but unrouted until the event details are finalized.
function Root() {
  return (
    <>
      <Outlet />
      <PageTransition />
    </>
  )
}

export const router = createBrowserRouter([
  {
    Component: Root,
    children: [
      { path: "/", Component: Landing },
      { path: "/arenas/:id", Component: ArenaPage },
      { path: "/faq", Component: FaqPage },
      { path: "/contact", Component: ContactPage },
      { path: "*", Component: NotFoundPage },
    ],
  },
])
