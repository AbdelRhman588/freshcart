
import React from 'react'
import { MoonLoader } from "react-spinners";

export default function loading() {
  return (
    <div className="flex justify-center items-center h-screen">
      <MoonLoader color="#16a34a" size={70} />
    </div>
  );
}
