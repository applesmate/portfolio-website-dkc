import Header from "../components/Header"
import Footer from "../components/Footer"
// import "../../public/fonts/BAUHS93.ttf"
import { useState, useEffect } from "react"
import "@fontsource/biorhyme";
import './../index.css';
import './../App.css';

export default function Projects() {
  return (
    <div className="bg-linear-to-t from-orange-700 to-orange-900 w-1/1 min-h-screen fixed overflow-scroll p-0 m-0">
      <div className="flex flex-col p-0 m-0 absolute w-1/1 top-0 min-h-1/1 align-center text-center">
        <Header />
        <h1 className="text-white font-[Baumans] my-20">Programming Projects</h1>
        <div className="flex flex-row flex-wrap justify-center gap-10 w-[calc(50%+2.5rem)] self-center">
          <button className="bg-linear-to-t from-gray-200 to-gray-300 hover:bg-linear-to-t hover:from-gray-700 hover:to-gray-600 w-[calc(50%-1.25rem)] min-h-30 text-[0.7em] outline-4 rounded-full outline-white outline- text-black justify-center flex flex-col">
            {false && <h2 className="font-[BioRhyme]">PENFRIENDS</h2>}
            <h2 className="font-black">PENFRIENDS</h2>
            <h3>Unfinished discreet messaging project (Privated)</h3>
          </button>
          <button className="bg-linear-to-t from-gray-200 to-gray-300 hover:bg-linear-to-t hover:from-gray-700 hover:to-gray-600 w-[calc(50%-1.25rem)] min-h-30 text-[0.7em] outline-4 rounded-full outline-white outline- text-white justify-center flex flex-col">
            <h2 className="font-black">Flying Car Simulator</h2>
            <h3 className="font-black">Vertically Integrated Project (VIP) I contributed to in 2025 for university (Privated)</h3>
          </button>
          <button onClick={() => window.open("https://github.com/DamonKongCountry/verifiable-credentials-zk-application")} className="bg-linear-to-t from-blue-900 to-blue-700 hover:bg-linear-to-t hover:from-teal-700 hover:to-teal-600 w-[calc(50%-1.25rem)] min-h-30 text-[0.7em] outline-4 rounded-full outline-white outline- text-white justify-center flex flex-col">
            <h2 className="font-[BioRhyme]">BBS+ Verifier App</h2>
            <h3>Thesis Project with AWS architecture demonstrating verification outside of crypto-trading</h3>
          </button>
        </div>
        <h1 className="text-white font-[Bauhaus] my-20">Animation Projects</h1>
        <div className="flex flex-row flex-wrap justify-center gap-10 w-[calc(50%+2.5rem)] self-center">
          <button onClick={() => window.open("https://www.youtube.com/watch?v=-SgSTHJe1x4")} className="bg-linear-to-t from-red-700 to-red-900 hover:bg-linear-to-t hover:from-rose-500 hover:to-rose-700 w-[calc(50%-1.25rem)] min-h-30 text-[0.7em] outline-4 rounded-full outline-white outline- text-black justify-center flex flex-col">
            <h2 className="font-[Charred]">CORPORATE MERCENARY</h2>
            <h3 className="font-[Baumans]">My focus for now</h3>
          </button>
          <button onClick={() => window.open("https://www.youtube.com/watch?v=lEdq6kuMieY")} className="bg-linear-to-t from-yellow-600 to-yellow-700 hover:bg-linear-to-t hover:from-yellow-400 hover:to-yellow-500 w-[calc(50%-1.25rem)] min-h-30 text-[0.7em] outline-4 rounded-full outline-white outline- text-white justify-center flex flex-col">
            <h2 className="font-[ChineseRocks]">Golden Light</h2>
            <h3 className="font-[Baumans]">My Magnum Opus (for the moment)</h3>
          </button>
          <button onClick={() => alert("This isn't a reality, yet!")} className="bg-linear-to-t from-emerald-900 to-emerald-700 hover:bg-linear-to-t hover:from-emerald-700 hover:to-emerald-600 w-[calc(50%-1.25rem)] min-h-30 text-[0.7em] outline-4 rounded-full outline-white outline- text-white justify-center flex flex-col">
            <h2 className="font-[Stretch]">Team Zorkress</h2>
            <h3 className="font-[Baumans]">TF2 inspired boomer dungeon crawler, still formulating it lol</h3>
          </button>
        </div>
        <Footer />
      </div>
    </div>
  )
}