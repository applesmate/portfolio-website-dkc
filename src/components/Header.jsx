import { useNavigate } from "react-router";
import { useState } from 'react';
import SettingsIcon from '@mui/icons-material/Settings';
import ImageIcon from '@mui/icons-material/Image';
import NightlightRoundIcon from '@mui/icons-material/NightlightRound';

export default function Header({ setImg, img }) {

  let navigate = useNavigate();

  const [showSettings, setShowSettings] = useState(false);
  const [showImages, setShowImages] = useState(true);

  return (
    <div className="flex flex-col w-4/5 h-2/11 self-center justify-space-between mt-10">
      <div className="flex flex-row items-center justify-between min-h-30">
        <div className="flex flex-row justify-start gap-10">
          <div className="headerButton hover:drop-shadow-[0_0_8px_white] focus:outline-none focus:border-none duration-300 text-white font-bold" onClick={() => navigate("/home")}>Home</div>
          <div className="headerButton hover:drop-shadow-[0_0_8px_white] focus:outline-none focus:border-none duration-300 text-white font-bold" onClick={() => navigate("/projects")}>Projects</div>
          <div className="headerButton hover:drop-shadow-[0_0_8px_white] focus:outline-none focus:border-none duration-300 text-white font-bold" onClick={() => navigate("/about")}>About</div>
        </div>
        <div className="flex flex-row-reverse justify-center gap-5 items-center">
          <button onClick={() => setShowSettings(!showSettings)} className="hover:drop-shadow-[0_0_10px_rgba(255,255,255,1)] duration-300 mr-5">
            <SettingsIcon sx={{
              outline: 'none',
              border: 'none',
              color: 'white',
              '&:hover': { transform: 'rotate(90deg)', transition: 'transform 0.3s ease', color: 'orange' },
              '&:focus': { color: 'yellow' },
              '&:active': { color: 'yellow' }
            }} />
          </button>
          <div onClick={() => { setImg(!img) }} hidden={showSettings} className="hover:drop-shadow-[0_0_10px_rgba(255,255,255,1)] duration-300">
            <ImageIcon sx={{ color: 'white' }} />
          </div>
          <div onClick={() => { setImg(!img) }} hidden={showSettings} className="hover:drop-shadow-[0_0_10px_rgba(255,255,255,1)] duration-300">
            <NightlightRoundIcon sx={{ color: 'white' }} />
          </div>
        </div>
      </div>
      <line className="w-full h-0.5 bg-white"></line>
    </div>
  )
}