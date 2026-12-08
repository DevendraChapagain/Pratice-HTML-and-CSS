const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  // The original page has no contact section or page to link to.
  { label: "Contact", href: null },
];

export default function Navbar() {
  return (
    <header className="flex h-[105px] w-full items-center justify-center bg-brand opacity-[0.92] max-tab:h-auto max-tab:min-h-[105px] max-tab:flex-wrap max-tab:gap-4 max-tab:px-5 max-tab:py-4 max-mob:justify-between">
      <nav
        className="flex h-14 w-[1240px] items-center justify-center max-tab:w-auto max-tab:flex-[1_1_300px] max-mob:basis-full"
        aria-label="Main"
      >
        <ul className="flex items-center justify-center gap-10 text-lg text-white max-mob:flex-wrap max-mob:gap-5 max-mob:text-base">
          {navItems.map((item) => (
            <li key={item.label} className="cursor-pointer">
              {item.href ? <a href={item.href}>{item.label}</a> : item.label}
            </li>
          ))}
        </ul>
      </nav>
      <button
        className="box-content h-14 w-[201px] cursor-pointer rounded-lg border-2 border-white bg-transparent text-lg text-white max-tab:w-auto max-tab:px-5 max-mob:box-border max-mob:w-full"
        type="button"
      >
        Book a 10 min call
      </button>
    </header>
  );
}
