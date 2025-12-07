"use client"; // Required because we use hooks

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "../lib/utils"; // Fixed path (see Issue 2 below)

interface NavLinkProps {
  href: string;
  className?: string;
  activeClassName?: string;
  children: React.ReactNode;
}

export const NavLink = ({ 
  href, 
  className, 
  activeClassName, 
  children,
  ...props 
}: NavLinkProps) => {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      className={cn(className, isActive && activeClassName)}
      {...props}
    >
      {children}
    </Link>
  );
};