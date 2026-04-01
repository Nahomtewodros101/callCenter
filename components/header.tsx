"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useAuth } from "@/lib/auth-context";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const { user, loading, logout, checkAuth } = useAuth();

  useEffect(() => {
    setIsMobileMenuOpen(false);
    checkAuth?.();
  }, [pathname]);
  // eslint-disable-next-line react-hooks/exhaustive-deps

  const navItems = [
    { label: "Features", href: "#features" },
    { label: "Solutions", href: "#solutions" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-border shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <div className="flex items-center gap-8">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <span className="text-xl font-bold tracking-tight">
                CallFlow&trade;
              </span>
            </Link>
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="relative text-sm font-medium text-muted-foreground transition-colors hover:text-foreground group"
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-accent transition-all duration-300 group-hover:w-full" />
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            {/* Desktop Auth */}
            <div className="hidden md:flex items-center gap-2">
              {loading ? (
                <div className="h-10 w-36 bg-muted/50 rounded-full animate-pulse" />
              ) : user ? (
                <>
                  <div className="hidden lg:block text-right text-sm">
                    <p className="font-medium text-foreground">{user.name}</p>
                    <p className="text-muted-foreground">{user.email}</p>
                  </div>
                  {user.role === "admin" && (
                    <Button variant="ghost" asChild>
                      <Link href="/admin">Dashboard</Link>
                    </Button>
                  )}
                  <Button className="bg-accent  " variant="link" onClick={() => logout()}>
                    Log out
                  </Button>
                </>
              ) : (
                <>
                  <Button variant="ghost" asChild>
                    <Link href="/login">Log In</Link>
                  </Button>
                  <Button asChild>
                    <Link href="/signup">Signup</Link>
                  </Button>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                className="p-2 rounded-lg hover:bg-muted  transition-transform "
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ${
          isMobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-background/95 backdrop-blur-xl border-t border-border px-4 py-6">
          <nav className="flex flex-col gap-4">
            {navItems.map((item, index) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-lg font-medium text-muted-foreground hover:text-foreground transition-all duration-300"
                style={{ animationDelay: `${index * 50}ms` }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            {/* Mobile Auth */}
            {loading ? (
              <div className="mt-4 pt-4 border-t border-border">
                <div className="h-10 w-full bg-muted/50 rounded-lg animate-pulse" />
              </div>
            ) : user ? (
              <div className="mt-4 pt-4 border-t border-border">
                <div className="text-center mb-4">
                  <p className="font-medium text-lg text-foreground">
                    {user.name}
                  </p>
                  <p className="text-muted-foreground text-sm">{user.email}</p>
                </div>
                <div className="flex flex-col gap-3">
                  {user.role === "admin" && (
                    <Button
                      variant="ghost"
                      className="justify-start text-lg"
                      onClick={() => setIsMobileMenuOpen(false)}
                      asChild
                    >
                      <Link href="/admin">Dashboard</Link>
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    className="justify-start text-lg"
                    onClick={() => {
                      logout();
                      setIsMobileMenuOpen(false);
                    }}
                  >
                    Log Out
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-3 mt-4 pt-4 border-t border-border">
                <Button
                  variant="ghost"
                  className="justify-start text-lg"
                  onClick={() => setIsMobileMenuOpen(false)}
                  asChild
                >
                  <Link href="/login">Log In</Link>
                </Button>
                <Button
                  className="rounded-full"
                  onClick={() => setIsMobileMenuOpen(false)}
                  asChild
                >
                  <Link href="/signup">SignUp</Link>
                </Button>
              </div>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
