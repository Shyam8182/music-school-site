"use client";
import React, { useState } from "react";
import { HoveredLink, Menu, MenuItem, ProductItem } from "./ui/navbar-menu";
import { cn } from "@/utils/cn";
import Link from "next/link";

function Navbar({ className }: { className?: string }) {
  const [active, setActive] = useState<string | null>(null);
  return (
    <div
      className={cn("fixed top-10 inset-x-0 max-w-2xl mx-auto z-50", className)}
    >

      <Menu setActive={setActive}>
        <Link href={"/"}>

          <MenuItem setActive={setActive} active={active} item="Home" />

        </Link>

        <MenuItem setActive={setActive} active={active} item="Our Corse">

          <div className="flex flex-col space-y-4 text-sm">

            <HoveredLink href="/">All Corse</HoveredLink>
            <HoveredLink href="/">Basic Music Theory</HoveredLink>
            <HoveredLink href="/">Advanced Compostion</HoveredLink>
            <HoveredLink href="/">Song Writing</HoveredLink>
            <HoveredLink href="/">Music Production</HoveredLink>
            
          </div>

        </MenuItem>

        <Link href={"/contect"}>

          <MenuItem setActive={setActive} active={active} item="Contect Us" /> 
        
        </Link>

      </Menu>
    </div>
  )
}

export default Navbar
