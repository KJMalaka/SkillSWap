
import Link from "next/link";
import { LayoutDashboard, User, Coins, Settings } from "lucide-react";

const footerNavLinks = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/profile", label: "Profile", icon: User },
    { href: "/credits", label: "Credits", icon: Coins },
    { href: "/settings", label: "Settings", icon: Settings },
];

export function SiteFooter() {
  return (
    <footer className="sticky bottom-0 z-40 w-full border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 md:hidden">
      <div className="container flex h-16 items-center justify-around">
        {footerNavLinks.map((link) => (
          <Link href={link.href} key={link.href} className="flex flex-col items-center gap-1 text-muted-foreground hover:text-primary transition-colors">
            <link.icon className="h-6 w-6" />
            <span className="text-xs">{link.label}</span>
          </Link>
        ))}
      </div>
    </footer>
  );
}
