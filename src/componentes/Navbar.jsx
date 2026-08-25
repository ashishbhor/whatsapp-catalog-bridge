import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { GiftIcon } from "@animateicons/react/lucide";

const Navbar = () => {
  const [showNav, setShowNav] = useState(true)
  const lastScrollY = useRef(0)
  const hideTimer = useRef(null)

  useEffect(() => {
  const handleScroll = () => {
    const currentScrollY = window.scrollY

    if (currentScrollY <= 10) {
      setShowNav(true)
      clearTimeout(hideTimer.current)
      lastScrollY.current = currentScrollY
      return
    }


    if (
      currentScrollY > lastScrollY.current &&
      currentScrollY > 150
    ) {
      setShowNav(false)
    }


    if (currentScrollY < lastScrollY.current) {
      setShowNav(true)
    }

    // Start 10 second timer only after user has scrolled
    clearTimeout(hideTimer.current)

    hideTimer.current = setTimeout(() => {
      setShowNav(false)
    }, 3000)

    lastScrollY.current = currentScrollY
  }

  window.addEventListener("scroll", handleScroll)

  return () => {
    window.removeEventListener("scroll", handleScroll)
    clearTimeout(hideTimer.current)
  }
}, [])

  return (
    <nav
      className={`
        fixed top-4 left-1/2 -translate-x-1/2
        z-50
        flex items-center justify-between
        w-[90%] max-w-6xl
        px-8 py-4
        rounded-2xl
        border border-white/10
        bg-black/30
        backdrop-blur-xl
        shadow-lg
        transition-all duration-500 ease-in-out
        ${
          showNav
            ? 'translate-y-0 opacity-100'
            : '-translate-y-32 opacity-0 pointer-events-none'
        }
      `}
    >
      {/* Logo */}
      <Link
        to="/"
        className="text-xl font-bold text-white flex  items-center gap-2"
      >
        GP <GiftIcon
  size={20}
  duration={1}
  color="#ff0000"
/>  shop
      </Link>

      {/* Links */}
      <div className="flex items-center gap-8">
        <Link
          to="/"
          className="text-black font-medium hover:text-blue-300 transition"
        >
          Home
        </Link>

        <Link
          to="/gifts"
          className="text-black font-medium hover:text-blue-300 transition"
        >
          Gift's
        </Link>

        <Link
          to="/offers"
          className="text-black font-medium hover:text-blue-300 transition"
        >
          Offer's
        </Link>

        <Link
          to="/about"
          className="text-black font-medium hover:text-blue-300 transition"
        >
          About
        </Link>
      </div>
    </nav>
  )
}

export default Navbar