
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  LuGift,
  LuHeadset,
  LuHeart,
  LuMenu,
  LuSearch,
  LuShoppingCart,
  LuTruck,
  LuUser,
  LuUserPlus,
  LuX,
} from "react-icons/lu";
import React ,{useContext} from "react"; 
import { signOut, useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { CartContext } from "@/context/CartContext";

const links = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Categories", href: "/categories" },
  { label: "Brands", href: "/brands" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const { data: mySession, status } = useSession();

  const { numberOfCartItems, setNumberOfCartItems } = useContext(CartContext);


  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white">
      {/* Top bar */}
      <div className="border-b border-gray-100 bg-gray-50 text-[13px] text-gray-700">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <LuTruck className="h-4 w-4 text-green-600" />
              Free Shipping on Orders 500 EGP
            </span>

            <span className="hidden items-center gap-1.5 sm:flex">
              <LuGift className="h-4 w-4 text-green-600" />
              New Arrivals Daily
            </span>
          </div>

          <div className="hidden items-center gap-4 sm:flex">
            {status === "unauthenticated" && (
              <>
                <Link
                  href="/login"
                  className="flex items-center gap-1.5 transition hover:text-green-600"
                >
                  <LuUser className="h-4 w-4 text-green-600" />
                  Sign In
                </Link>

                <Link
                  href="/register"
                  className="flex items-center gap-1.5 transition hover:text-green-600"
                >
                  <LuUserPlus className="h-4 w-4 text-green-600" />
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="mx-auto flex h-20 max-w-7xl items-center gap-4 px-4 lg:gap-6">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <LuShoppingCart className="h-8 w-8 text-green-600" />
          <span className="text-2xl font-bold tracking-tight text-gray-900">
            FreshCart
          </span>
        </Link>

        <div className="flex h-12 min-w-0 flex-1 items-center rounded-full border border-gray-200 bg-white ps-6 pe-1.5">
          <input
            type="search"
            placeholder="Search for products, brands and more..."
            className="min-w-0 flex-1 bg-transparent text-sm text-gray-700 outline-none placeholder:text-gray-400"
          />

          <button
            type="button"
            aria-label="Search"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-600 text-white transition hover:bg-green-700"
          >
            <LuSearch className="h-4 w-4" />
          </button>
        </div>

        <nav className="ms-auto hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="flex items-center gap-1 text-[15px] font-medium text-gray-800 transition hover:text-green-600"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 border-e border-gray-200 pe-5 xl:flex">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-green-50 text-green-600">
            <LuHeadset className="h-5 w-5" />
          </span>

          <div className="leading-tight">
            <p className="text-xs text-gray-500">Support</p>
            <p className="text-sm font-semibold text-gray-800">
              24/7 Help
            </p>
          </div>
        </div>

        <div className="ms-auto flex items-center gap-3 sm:gap-4 md:ms-0">
          <button
            type="button"
          
            className="hidden text-gray-600 transition hover:text-green-600 sm:block"
          >
          <Link href="/cart"> <LuHeart className="h-6 w-6" /></Link>
          </button>

          <button
            type="button"
            
            className="relative text-gray-600 transition hover:text-green-600"
          >
          <Link href = "/wishlist"> 
           <LuShoppingCart className="h-6 w-6" />
           {numberOfCartItems !== 0 && (
            <div className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-semibold text-white">
              {numberOfCartItems}
            </div>
            
           ) }
           
           </Link>

            
          
          </button>

          {/* Login / Logout */}
          {status === "loading" ? null : status === "unauthenticated" ? (
            <Link
              href="/login"
              className="hidden h-12 items-center gap-2 rounded-full bg-green-600 px-6 text-sm font-semibold text-white transition hover:bg-green-700 sm:flex"
            >
              <LuUser className="h-4 w-4" />
              Sign In
            </Link>
          ) : (
            <div className="hidden items-center gap-3 sm:flex">
              <span className="text-sm font-semibold text-gray-800">
                {mySession?.user?.name}
              </span>

              <Button
                onClick={() => signOut({ callbackUrl: "/login" })}
                className="rounded bg-red-500 hover:bg-red-600"
              >
                Log Out
              </Button>
            </div>
          )}

          {/* Toggle menu */}
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="flex items-center justify-center rounded-lg p-2 text-gray-700 hover:bg-gray-100 lg:hidden"
          >
            {open ? (
              <LuX className="h-6 w-6" />
            ) : (
              <LuMenu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="border-t border-gray-100 bg-white px-4 py-4 lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-4 py-3 text-sm font-medium text-gray-800 transition hover:bg-green-50 hover:text-green-600"
              >
                {link.label}
              </Link>
            ))}

            {status === "unauthenticated" ? (
              <>
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="mt-2 flex items-center gap-2 rounded-lg bg-green-600 px-4 py-3 text-sm font-semibold text-white hover:bg-green-700"
                >
                  <LuUser className="h-4 w-4" />
                  Sign In
                </Link>

                <Link
                  href="/register"
                  onClick={() => setOpen(false)}
                  className="mt-2 flex items-center gap-2 rounded-lg bg-green-600 px-4 py-3 text-sm font-semibold text-white hover:bg-green-700"
                >
                  <LuUserPlus className="h-4 w-4" />
                  Sign Up
                </Link>
              </>
            ) : status === "authenticated" ? (
              <>
                <p className="px-4 py-2 font-semibold text-gray-800">
                  Welcome {mySession?.user?.name}
                </p>

                <Button
                  onClick={() => {
                    setOpen(false);
                    signOut({ callbackUrl: "/login" });
                  }}
                  className="mt-2 rounded bg-red-500 hover:bg-red-600"
                >
                  Log Out
                </Button>
              </>
            ) : null}
          </div>
        </nav>
      )}
    </header>
  );
}
