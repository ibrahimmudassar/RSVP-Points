"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Navbar as HeroUINavbar,
  NavbarContent,
  NavbarMenu,
  NavbarMenuToggle,
  NavbarBrand,
  NavbarItem,
  NavbarMenuItem,
} from "@heroui/navbar";
import { Button } from "@heroui/button";

export default function SignOutNav() {
  const router = useRouter();
  const [isAuthed, setIsAuthed] = useState<boolean>(false);

  useEffect(() => {
    const check = () => {
      const token = sessionStorage.getItem("google_id_token");
      setIsAuthed(typeof token === "string" && token.length > 0);
    };

    check();
    window.addEventListener("auth-changed", check);
    return () => window.removeEventListener("auth-changed", check);
  }, []);

  if (!isAuthed) return null;

  return (
    <NavbarItem className="hidden md:flex">
      <Button
        className="text-sm font-normal"
        onClick={() => {
          sessionStorage.removeItem("google_id_token");
          window.dispatchEvent(new Event("auth-changed"));
          router.push("/");
        }}
        variant="flat"
      >
        Sign out
      </Button>
    </NavbarItem>
  );
}
