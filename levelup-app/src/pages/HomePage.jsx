import { Link } from "react-router";
import { paths } from "../routes/paths.js";
/*btw, in my previous attempt here, I tried importing the logo with the file paths, and that 
failed constantly. Then it worked when I just reference the image directly in the src
then I tried to just copy the path from files explorer, but turns out the '\' was wrong
and had to be '/', either way it still failed with import */

/** Landing page. Design: levelup-designs/{desktop,mobile}/landing_home_page.png */
function HomePage() {
  return (
    <>
    {/*
    I used my own css in the "homepage.css" file in the styles folder
    keep old tailwind here for reference:
    main: flex flex-1 flex-col justify-center gap-8  px-6 py-16 md:px-16
    link: text-pixel w-fit rounded-full bg-rocket-red px-8 py-3 text-2xl text-orbit-green
     */}
    <main className="home-layout bg-space">
      
      <img className="logo" src="/assets/logos/softserve-logo.webp" alt="logo"/>
      
      <section className="content-container">
        <div className="level-up-container">
        <img style={{width:"512px"}} src="/assets/logos/time-to-level-up.webp"/>{/*figure out this image */}
        <Link
          to={paths.graduates}
          className="">
          View graduates
        </Link>
        </div>
      </section>
      
      
    </main>
    </>
    
  );
}

export default HomePage;
