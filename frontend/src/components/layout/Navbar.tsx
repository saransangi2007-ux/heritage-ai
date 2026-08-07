"use client";

import Link from "next/link";
import { useAuth } from "@/lib/auth";
import { ThemeToggle } from "./ThemeToggle";
import { Button, buttonVariants } from "@/components/ui/button";
import { 
  Menu, X, User as UserIcon, LogOut, Shield, Map as MapIcon, 
  BookOpen, Compass, ChevronDown 
} from "lucide-react";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuGroup,
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export function Navbar() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/monuments", label: "Explore", icon: <Compass className="w-4 h-4 mr-2" /> },
    { href: "/map", label: "Map", icon: <MapIcon className="w-4 h-4 mr-2" /> },
    { href: "/research", label: "Research", icon: <BookOpen className="w-4 h-4 mr-2" /> },
  ];

  return (
    <motion.header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled 
          ? "bg-background/80 backdrop-blur-md border-b border-border shadow-sm py-3" 
          : "bg-transparent py-5"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="font-fraunces text-2xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">
            HeritageVerse
          </span>
          <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 text-[10px] px-1.5 py-0">
            AI
          </Badge>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          {navLinks.map((link) => (
            <Link 
              key={link.href} 
              href={link.href}
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors flex items-center"
            >
              {link.label}
            </Link>
          ))}
          {isAdmin && (
            <Link 
              href="/admin"
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors flex items-center"
            >
              Admin
            </Link>
          )}
        </nav>

        <div className="hidden md:flex items-center space-x-4">
          <ThemeToggle />
          
          {isAuthenticated ? (
            <DropdownMenu>
              <DropdownMenuTrigger className="outline-none focus:outline-none">
                <div className={buttonVariants({ variant: "ghost", className: "pl-2 pr-3 py-1 h-auto flex items-center gap-2 hover:bg-secondary/50 rounded-full cursor-pointer" })}>
                  <Avatar className="w-8 h-8 border border-border">
                    <AvatarFallback className="bg-primary/20 text-primary text-xs">
                      {user?.name?.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col items-start text-left">
                    <span className="text-sm font-medium leading-none">{user?.name}</span>
                    <span className="text-xs text-muted-foreground capitalize mt-1">{user?.role}</span>
                  </div>
                  <ChevronDown className="w-4 h-4 text-muted-foreground ml-1" />
                </div>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 glass-effect">
                <DropdownMenuGroup>
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Link href="/profile" className="cursor-pointer flex items-center w-full">
                    <UserIcon className="w-4 h-4 mr-2" />
                    Profile
                  </Link>
                </DropdownMenuItem>
                {isAdmin && (
                  <DropdownMenuItem>
                    <Link href="/admin" className="cursor-pointer flex items-center w-full">
                      <Shield className="w-4 h-4 mr-2" />
                      Admin Dashboard
                    </Link>
                  </DropdownMenuItem>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout} className="text-destructive focus:text-destructive cursor-pointer flex items-center w-full">
                  <LogOut className="w-4 h-4 mr-2" />
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="flex items-center space-x-2">
              <Link href="/auth/login" className={buttonVariants({ variant: "ghost" })}>
                Log in
              </Link>
              <Link href="/auth/signup" className={`${buttonVariants()} rounded-full px-6`}>
                Sign up
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden flex items-center gap-2">
          <ThemeToggle />
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger className={buttonVariants({ variant: "ghost", size: "icon" })}>
              <Menu className="w-5 h-5" />
            </SheetTrigger>
            <SheetContent side="right" className="glass-effect border-l border-border/50 w-[300px]">
              <div className="flex flex-col h-full mt-6">
                <div className="space-y-4 mb-8">
                  <span className="font-fraunces text-2xl font-bold tracking-tight">
                    HeritageVerse
                  </span>
                </div>
                
                <div className="flex flex-col space-y-3 flex-1">
                  {navLinks.map((link) => (
                    <Link 
                      key={link.href} 
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="text-lg font-medium py-2 border-b border-border/50 flex items-center"
                    >
                      {link.icon}
                      {link.label}
                    </Link>
                  ))}
                  {isAdmin && (
                    <Link 
                      href="/admin"
                      onClick={() => setIsOpen(false)}
                      className="text-lg font-medium py-2 border-b border-border/50 flex items-center"
                    >
                      <Shield className="w-4 h-4 mr-2" />
                      Admin
                    </Link>
                  )}
                </div>

                <div className="mt-auto pt-6 border-t border-border/50">
                  {isAuthenticated ? (
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarFallback className="bg-primary/20 text-primary">
                            {user?.name?.charAt(0).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{user?.name}</p>
                          <p className="text-xs text-muted-foreground capitalize">{user?.role}</p>
                        </div>
                      </div>
                      <Button variant="outline" className="w-full justify-start text-destructive hover:text-destructive" onClick={() => {
                        logout();
                        setIsOpen(false);
                      }}>
                        <LogOut className="w-4 h-4 mr-2" />
                        Log out
                      </Button>
                    </div>
                  ) : (
                    <div className="flex flex-col space-y-3">
                      <Link href="/auth/login" onClick={() => setIsOpen(false)} className={`${buttonVariants({ variant: "outline" })} w-full`}>
                        Log in
                      </Link>
                      <Link href="/auth/signup" onClick={() => setIsOpen(false)} className={`${buttonVariants()} w-full`}>
                        Sign up
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  );
}
