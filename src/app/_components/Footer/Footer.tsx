import React from 'react'

export default function Footer() {
  return (
    <div className = "fixed bottom-0  inset-e-0   inset-s-0  flex  justify-center items-center p-2 text-3xl font-bold bg-emerald-600 text-white flex ">
      Footer
    </div>
  )
}

// import Link from "next/link";
// import {
//   LuShoppingCart,
//   LuPhone,
//   LuMail,
//   LuMapPin,
//   LuFacebook,
//   LuTwitter,
//   LuInstagram,
//   LuYoutube,
// } from "react-icons/lu";

// const footerSections = [
//   {
//     title: "Shop",
//     links: [
//       { label: "All Products", href: "/shop" },
//       { label: "Categories", href: "/categories" },
//       { label: "Brands", href: "/brands" },
//       { label: "Electronics", href: "/categories/electronics" },
//       { label: "Men's Fashion", href: "/categories/mens-fashion" },
//       { label: "Women's Fashion", href: "/categories/womens-fashion" },
//     ],
//   },
//   {
//     title: "Account",
//     links: [
//       { label: "My Account", href: "/account" },
//       { label: "Order History", href: "/orders" },
//       { label: "Wishlist", href: "/wishlist" },
//       { label: "Shopping Cart", href: "/cart" },
//       { label: "Sign In", href: "/signin" },
//       { label: "Create Account", href: "/signup" },
//     ],
//   },
//   {
//     title: "Support",
//     links: [
//       { label: "Contact Us", href: "/contact" },
//       { label: "Help Center", href: "/help" },
//       { label: "Shipping Info", href: "/shipping" },
//       { label: "Returns & Refunds", href: "/returns" },
//       { label: "Track Order", href: "/track-order" },
//     ],
//   },
//   {
//     title: "Legal",
//     links: [
//       { label: "Privacy Policy", href: "/privacy" },
//       { label: "Terms of Service", href: "/terms" },
//       { label: "Cookie Policy", href: "/cookies" },
//     ],
//   },
// ];

// const socialLinks = [
//   { label: "Facebook", icon: LuFacebook, href: "https://facebook.com" },
//   { label: "Twitter", icon: LuTwitter, href: "https://twitter.com" },
//   { label: "Instagram", icon: LuInstagram, href: "https://instagram.com" },
//   { label: "YouTube", icon: LuYoutube, href: "https://youtube.com" },
// ];

// export default function Footer() {
//   return (
//     <footer className="mt-auto bg-[#111827] text-gray-400">
//       <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
//         <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_0.9fr_0.9fr_0.9fr_0.9fr] lg:gap-12">
//           <div>
//             <Link
//               href="/"
//               className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-gray-900"
//             >
//               <LuShoppingCart className="h-8 w-8 text-green-600" />
//               <span className="text-2xl font-bold tracking-tight">
//                 FreshCart
//               </span>
//             </Link>

//             <p className="mt-8 max-w-md text-sm leading-7">
//               FreshCart is your one-stop destination for quality products.
//               From fashion to electronics, we bring you the best brands at
//               competitive prices with a seamless shopping experience.
//             </p>

//             <div className="mt-6 space-y-4 text-sm">
//               <a
//                 href="tel:+18001234567"
//                 className="flex items-center gap-3 transition hover:text-green-500"
//               >
//                 <LuPhone className="h-4 w-4 shrink-0 text-green-500" />
//                 +1 (800) 123-4567
//               </a>

//               <a
//                 href="mailto:support@freshcart.com"
//                 className="flex items-center gap-3 transition hover:text-green-500"
//               >
//                 <LuMail className="h-4 w-4 shrink-0 text-green-500" />
//                 support@freshcart.com
//               </a>

//               <p className="flex items-center gap-3">
//                 <LuMapPin className="h-4 w-4 shrink-0 text-green-500" />
//                 123 Commerce Street, New York, NY 10001
//               </p>
//             </div>

//             <div className="mt-8 flex items-center gap-3">
//               {socialLinks.map(({ label, icon: Icon, href }) => (
//                 <a
//                   key={label}
//                   href={href}
//                   target="_blank"
//                   rel="noreferrer"
//                   aria-label={label}
//                   className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1f2937] transition hover:bg-green-600 hover:text-white"
//                 >
//                   <Icon className="h-5 w-5" />
//                 </a>
//               ))}
//             </div>
//           </div>

//           {footerSections.map((section) => (
//             <div key={section.title}>
//               <h3 className="mb-7 text-base font-semibold text-white">
//                 {section.title}
//               </h3>

//               <ul className="space-y-5 text-sm">
//                 {section.links.map((link) => (
//                   <li key={link.label}>
//                     <Link
//                       href={link.href}
//                       className="transition hover:text-green-500"
//                     >
//                       {link.label}
//                     </Link>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           ))}
//         </div>
//       </div>
//     </footer>
//   );
// }
