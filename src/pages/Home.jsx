import Header from "../components/Header"
import Footer from "../components/Footer"
import { useState, useEffect } from "react"

export default function Home() {
  const [showImages, setShowImages] = useState(true);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth / window.innerHeight < 1) {
        setShowImages(false);
      } else {
        setShowImages(true);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleImages = (imageState) => {
    setShowImages(imageState)
  }

  return (
    <div className="bg-linear-to-t from-orange-700 to-orange-900 w-1/1 min-h-screen fixed overflow-scroll p-0 m-0">
      <div className="flex flex-col p-0 m-0 absolute w-1/1 top-0 min-h-1/1 align-center text-center">
        <Header setImg={handleImages} img={showImages} />
        <h1 className="text-white font-[Baumans] my-20">Damon Khor Crowley</h1>
        <div className="relative w-7/8 min-w-100 min-h-150 text-white self-center font-normal flex flex-col gap-6 justify-around">
          <h3 className="underline">Who am I?</h3>
          <h2>My name is Damon Khor Crowley</h2>
          <h3 className="">Proficiencies: React, TS, PSQL/SQL, C#, C++, Python</h3>
          <h5 className="">For the last five years, I have been honing my skills in software engineering as an undergraduate in the University of New South Wales</h5>
          <h5>I have previously interned at Brilliance Financial Technology from March 2026 to June 2026, becoming proficient in creating graphs with efficient database queries and improving efficiency in asynchornous object oriented systems. Brilliance is a financial software-as-a-service company which specialises in providing forecasts for the banks of Australia in which I was made familiar with the ticketing workflow of modern software companies.</h5>
          <h5>In the past three years specifically, I have focused on DevOps, database and QA skills with my side projects (see the "Projects" tab). I have also made myself comfortable with using Generative AI (Claude, Github Copilot) for bugfixing with programming.</h5>
          <h5>Specifically, I developed a draft messaing application with my friend Jnathan Yeo which allowed you to vent your thoughts to random users also using the application. While we designed a monetisation system, an inbox system on the front page akin to Google Mail and supported stickers on messages, we also thought about a profanity filter, replies and a friend/block system. I am also thinking of making a CLI game akin to Zork in my spare time.</h5>
          <h5>In my spare time, I animate, make games, play basketball and go to Sunday gym. Sunday gym is my religion</h5>
        </div>
        <Footer />
      </div>
      {/* <button onClick={() => setShowImages(!showImages)} className="absolute top-0 right-0 bg-white text-black p-2 m-2 rounded-full">Toggle Images</button> */}
      {showImages &&
        <>
          {/* <div className="absolute right-0 top-40">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 250 350" width="30vw" height={1000}>
              <defs>
                <clipPath id="mask1">
                  <polygon points="250,10 120,20 25,80 10,270 40,330 250,340" />
                </clipPath>
              </defs>

              <image id="image1" className="image__svg-image" width="100%" height="100%" clipPath="url(#mask1)" href="https://imagedelivery.net/SYqdpHruew-sMg33y-POLQ/8a106c8d-f891-4eb9-c3ec-50d50b75b500/public" />
            </svg>
          </div>
          <div className="absolute left-0 top-40">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 250 350" width="30vw" height={1000}>
              <defs>
                <clipPath id="mask2">
                  <polygon points="0,10 250,120 200,340 0,310" />
                </clipPath>
              </defs>

              <image id="image2" className="image__svg-image" height="100%" x="-75%" clipPath="url(#mask2)" href="https://imagedelivery.net/SYqdpHruew-sMg33y-POLQ/1c07cb97-b077-4a27-280a-d8c777e96600/public" />
            </svg>
          </div> */}
        </>
      }
    </div>

  )
}