import React, { useState } from "react";

const NavbarSection: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  // Opcional: lógica para cambiar el tema (dark/light)
  const [darkMode, setDarkMode] = useState(false);

  const handleMenuToggle = () => setMenuOpen((prev) => !prev);

  const handleThemeSwitch = () => setDarkMode((prev) => !prev);

  // Opcional: cerrar menú al hacer click fuera
  React.useEffect(() => {
    const closeMenu = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest("#navbarCollapse") && !target.closest("#navbarToggler")) {
        setMenuOpen(false);
      }
    };
    if (menuOpen) {
      document.addEventListener("click", closeMenu);
    }
    return () => document.removeEventListener("click", closeMenu);
  }, [menuOpen]);

  return (
    <header className="ud-header absolute left-0 top-0 z-40 flex w-full items-center bg-transparent">
      <div className="container">
        <div className="relative -mx-4 flex items-center justify-between">
          <div className="w-60 max-w-full px-4">
            <a href="/" className="navbar-logo block w-full py-5">
              <img
                src="/assets/logo/logo-white.svg"
                alt="logo"
                className="header-logo w-full"
              />
            </a>
          </div>
          <div className="flex w-full items-center justify-between px-4">
            <div>
              <button
                id="navbarToggler"
                className="absolute right-4 top-1/2 block -translate-y-1/2 rounded-lg px-3 py-[6px] ring-primary focus:ring-2 lg:hidden"
                aria-label="Abrir menú"
                onClick={handleMenuToggle}
              >
                <span className="relative my-[6px] block h-[2px] w-[30px] bg-white"></span>
                <span className="relative my-[6px] block h-[2px] w-[30px] bg-white"></span>
                <span className="relative my-[6px] block h-[2px] w-[30px] bg-white"></span>
              </button>
              <nav
                id="navbarCollapse"
                className={`absolute right-4 top-full ${
                  menuOpen ? "block" : "hidden"
                } w-full max-w-[250px] rounded-lg bg-white py-5 shadow-lg dark:bg-dark-2 lg:static lg:block lg:w-full lg:max-w-full lg:bg-transparent lg:px-4 lg:py-0 lg:shadow-none dark:lg:bg-transparent xl:px-6`}
              >
                <ul className="block lg:flex 2xl:ml-20">
                  {[
                    { href: "#home", label: "Home" },
                    { href: "#about", label: "About" },
                    { href: "#pricing", label: "Pricing" },
                    { href: "#team", label: "Team" },
                    { href: "#contact", label: "Contact" },
                    { href: "/blog-grids.html", label: "Blog" },
                  ].map((item) => (
                    <li className="group relative" key={item.label}>
                      <a
                        href={item.href}
                        className="ud-menu-scroll mx-8 flex py-2 text-base font-medium text-dark group-hover:text-primary dark:text-white lg:mr-0 lg:inline-flex lg:px-0 lg:py-6 lg:text-white lg:group-hover:text-white lg:group-hover:opacity-70"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                  <li className="submenu-item group relative">
                    <a
                      href="#"
                      className="relative mx-8 flex items-center justify-between py-2 text-base font-medium text-dark group-hover:text-primary dark:text-white lg:ml-8 lg:mr-0 lg:inline-flex lg:py-6 lg:pl-0 lg:pr-4 lg:text-white lg:group-hover:text-white lg:group-hover:opacity-70 xl:ml-10"
                    >
                      Pages
                      <svg
                        className="ml-2 fill-current"
                        width="16"
                        height="20"
                        viewBox="0 0 16 20"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M7.99999 14.9C7.84999 14.9 7.72499 14.85 7.59999 14.75L1.84999 9.10005C1.62499 8.87505 1.62499 8.52505 1.84999 8.30005C2.07499 8.07505 2.42499 8.07505 2.64999 8.30005L7.99999 13.525L13.35 8.25005C13.575 8.02505 13.925 8.02505 14.15 8.25005C14.375 8.47505 14.375 8.82505 14.15 9.05005L8.39999 14.7C8.27499 14.825 8.14999 14.9 7.99999 14.9Z" />
                      </svg>
                    </a>
                    <div className="submenu relative left-0 top-full hidden w-[250px] rounded-sm bg-white p-4 transition-[top] duration-300 group-hover:opacity-100 dark:bg-dark-2 lg:invisible lg:absolute lg:top-[110%] lg:block lg:opacity-0 lg:shadow-lg lg:group-hover:visible lg:group-hover:top-full">
                      {[
                        { href: "/about.html", label: "About Page" },
                        { href: "/pricing.html", label: "Pricing Page" },
                        { href: "/contact.html", label: "Contact Page" },
                        { href: "/blog-grids.html", label: "Blog Grid Page" },
                        { href: "/blog-details.html", label: "Blog Details Page" },
                        { href: "/signup.html", label: "Sign Up Page" },
                        { href: "/signin.html", label: "Sign In Page" },
                        { href: "/404.html", label: "404 Page" },
                      ].map((sub) => (
                        <a
                          key={sub.label}
                          href={sub.href}
                          className="block rounded px-4 py-[10px] text-sm text-body-color hover:text-primary dark:text-dark-6 dark:hover:text-primary"
                        >
                          {sub.label}
                        </a>
                      ))}
                    </div>
                  </li>
                </ul>
              </nav>
            </div>
            <div className="flex items-center justify-end pr-16 lg:pr-0">
              <label
                htmlFor="themeSwitcher"
                className="inline-flex cursor-pointer items-center"
                aria-label="themeSwitcher"
                name="themeSwitcher"
              >
                <input
                  type="checkbox"
                  name="themeSwitcher"
                  id="themeSwitcher"
                  className="sr-only"
                  checked={darkMode}
                  onChange={handleThemeSwitch}
                />
                <span className="block text-white dark:hidden">
                  {/* Icono claro */}
                  <svg
                    className="fill-current"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <path d="M13.3125 1.5C12.675 1.3125 12.0375 1.1625 11.3625 1.05C10.875 0.975 10.35 1.2375 10.1625 1.6875C9.9375 2.1375 10.05 2.7 10.425 3C13.0875 5.475 14.0625 9.1125 12.975 12.525C11.775 16.3125 8.25 18.975 4.1625 19.0875C3.6375 19.0875 3.225 19.425 3.075 19.9125C2.925 20.4 3.15 20.925 3.5625 21.1875C4.5 21.75 5.4375 22.2 6.375 22.5C7.4625 22.8375 8.5875 22.9875 9.7125 22.9875C11.625 22.9875 13.5 22.5 15.1875 21.5625C17.85 20.1 19.725 17.7375 20.55 14.8875C22.1625 9.2625 18.975 3.375 13.3125 1.5ZM18.9375 14.4C18.2625 16.8375 16.6125 18.825 14.4 20.0625C12.075 21.3375 9.4125 21.6 6.9 20.85C6.6375 20.775 6.3375 20.6625 6.075 20.55C10.05 19.7625 13.35 16.9125 14.5875 13.0125C15.675 9.5625 15 5.925 12.7875 3.075C17.5875 4.6875 20.2875 9.675 18.9375 14.4Z" />
                  </svg>
                </span>
                <span className="hidden text-white dark:block">
                  {/* Icono oscuro */}
                  <svg
                    className="fill-current"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <g clipPath="url(#clip0)">
                      <path d="M12 6.9C9.18752 6.9 6.90002 9.18749 6.90002 12C6.90002 14.8125 9.18752 17.1 12 17.1C14.8125 17.1 17.1 14.8125 17.1 12C17.1 9.18749 14.8125 6.9 12 6.9ZM12 15.4125C10.125 15.4125 8.58752 13.875 8.58752 12C8.58752 10.125 10.125 8.58749 12 8.58749C13.875 8.58749 15.4125 10.125 15.4125 12C15.4125 13.875 13.875 15.4125 12 15.4125Z" />
                      <path d="M12 4.2375C12.45 4.2375 12.8625 3.8625 12.8625 3.375V1.5C12.8625 1.05 12.4875 0.637497 12 0.637497C11.55 0.637497 11.1375 1.0125 11.1375 1.5V3.4125C11.175 3.8625 11.55 4.2375 12 4.2375Z" />
                      <path d="M12 19.7625C11.55 19.7625 11.1375 20.1375 11.1375 20.625V22.5C11.1375 22.95 11.5125 23.3625 12 23.3625C12.45 23.3625 12.8625 22.9875 12.8625 22.5V20.5875C12.8625 20.1375 12.45 19.7625 12 19.7625Z" />
                      {/* ...otros paths... */}
                    </g>
                    <defs>
                      <clipPath id="clip0">
                        <rect width="24" height="24" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                </span>
              </label>
              <div className="hidden sm:flex">
                <a
                  href="/signin.html"
                  className="loginBtn px-[22px] py-2 text-base font-medium text-white hover:opacity-70"
                >
                  Sign In
                </a>
                <a
                  href="/signup.html"
                  className="signUpBtn rounded-md bg-white bg-opacity-20 px-6 py-2 text-base font-medium text-white duration-300 ease-in-out hover:bg-opacity-100 hover:text-dark"
                >
                  Sign Up
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default NavbarSection;