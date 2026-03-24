"use client";

import Link from "next/link";
import { Phone, Twitter, Linkedin, Github, Youtube } from "lucide-react";

const socialLinks = [
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Github, href: "#", label: "GitHub" },
  { icon: Youtube, href: "#", label: "YouTube" },
];

export function Footer() {
  return (
    <footer className="bg-secondary/30 border-t border-border">
      <div className="mx-auto max-w-4xl px-6 py-16 text-center">
        {/* Logo */}
        <Link href="/" className="inline-flex items-center gap-2 mb-6">
          <span className="text-2xl font-bold tracking-tight">CallFlow</span>
        </Link>

        {/* Description */}
        <p className="text-sm text-muted-foreground leading-relaxed mb-8 max-w-md mx-auto">
          Transform your customer support with Seamless integration, real-time analytics, and exceptional
          experiences.
        </p>

        {/* Social Links */}
        <div className="flex justify-center items-center gap-5 mb-12">
          {socialLinks.map((social, index) => {
            const Icon = social.icon;
            return (
              <a
                key={index}
                href={social.href}
                aria-label={social.label}
                className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-all duration-300 hover:scale-105"
              >
                <Icon className="w-5 h-5" />
              </a>
            );
          })}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground mb-4">
            © {new Date().getFullYear()} CallFlow, Inc. All rights reserved by
            Nahom Tewodros
          </p>
        </div>
      </div>
    </footer>
  );
}
