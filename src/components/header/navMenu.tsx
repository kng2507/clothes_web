// import { handleScroll } from "@/components/Helper/ScrollTo";
// import menuItems from "../constant/menuItems";
// import Link from "next/link";
// import React from "react";
// import { CgClose } from "react-icons/cg";

// type Props = {
//   showNav: boolean;
//   closeNav: () => void;
// };

// const MobileNav = ({ showNav, closeNav }: Props) => {
//   const navOpen = showNav ? "translate-x-0" : "translate-x-[100%]";

//   return (
//     <div>
//       {/* overlay */}
//       <div
//         className={`fixed inset-0 ${navOpen} transform transition-all right-0 duration-500 z-[100002] bg-black opacity-60 w-full h-screen`}
//       ></div>
//       {/* navlinks */}
//       <div
//         className={`flex flex-col ${navOpen}  justify-center items-center gap-8 text-white fixed h-full transform transition-all duration-500 delay-300 w-[80%] sm:w-[60%] bg-gray-800 space-y-6 z-[100050] right-0`}
//       >
//         {menuItems.map((link) => {
//           return (
//             <Link
//               key={link.name}
//               href={link.h}
//               onClick={(e) => {
//                 closeNav();
//                 handleScroll(e, link.url.replace("#", ""));
//               }}
//             >
//               <p className="text-white w-fit text-xl ml-12 pb-1 border-white sm:text-[30px] hover:text-cyan-300 hover:underline transition-all duration-200">
//                 {link.label}
//               </p>
//             </Link>
//           );
//         })}
//         {/* cross icon */}
//         <CgClose
//           onClick={closeNav}
//           className="absolute top-[0.7rem] right-[1.4rem] sm:w-8 w-6 h-6 hover:text-cyan-300 cursor-pointer"
//         />
//       </div>
//     </div>
//   );
// };
// export default MobileNav;
