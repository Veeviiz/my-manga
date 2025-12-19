import { useEffect, useState } from "react";
import { IoMenu } from "react-icons/io5";
import { IoMdClose } from "react-icons/io";
const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  const navLinks = [
    { label: "HOME", href: "/" },
    { label: "CATEGORIE", href: "#" },
    { label: "MOST POPULAR", href: "#" },
  ];
  return (
    <>
      <nav
        className={`fixed w-full top-0 left-0 z-50 font-display transition-all duration-300  ${
          isScrolled ? "bg-white shadow-md" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex justify-between items-center h-16 ">
            {/* Logo */}
            <h1 className="text-4xl font-bold text-black ">MYMANGA</h1>

            {/* Desktop Menu */}
            <ul className="hidden md:flex gap-8 text-zinc-900 font-bold text-2xl">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="hover:text-zinc-500 transition"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Mobile Button */}
            <button className="md:hidden " onClick={() => setOpen(!open)}>
              {open ? <IoMdClose size={28} /> : <IoMenu size={28} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {open && (
            <ul className={`md:hidden bg-white border-t py-4 space-y-4`}>
              {navLinks.map((link) => (
                <li key={link.label} className="text-center">
                  <a
                    href={link.href}
                    className="text-black text-lg hover:text-blue-500 transition "
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </nav>
    </>
  );
};

export default Navbar;
