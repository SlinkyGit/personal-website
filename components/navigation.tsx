import Link from "next/link"

const navItems = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Research", href: "#research" },
  { label: "Experience", href: "#experience" },
]

export function Navigation() {
  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border/50 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-2 duration-500">
      <div className="max-w-2xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="font-medium text-foreground hover:text-accent transition-colors">
            NS
          </Link>
          
          <ul className="flex items-center gap-3 min-[380px]:gap-5 sm:gap-6">
            {navItems.map((item, index) => (
              <li
                key={item.href}
                className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-1 fill-mode-backwards duration-500"
                style={{ animationDelay: `${150 + index * 50}ms` }}
              >
                <Link
                  href={item.href}
                  className="text-xs min-[380px]:text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  )
}
