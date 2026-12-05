import { Link } from "react-router";
import { paths } from "../routes/paths.js";

/** Landing page. Design: levelup-designs/{desktop,mobile}/landing_home_page.png */
function HomePage() {
  return (
    <>
    {/*keep old tailwind here for reference:
    main: flex flex-1 flex-col justify-center gap-8  px-6 py-16 md:px-16
    link: text-pixel w-fit rounded-full bg-rocket-red px-8 py-3 text-2xl text-orbit-green
     */}
    <main className="home-layout bg-space">
      
     <img style={{width:"512px"}} src="assets/logos/time-to-level-up.webp"/>{/*figure out this image */}
       

      <Link
        to={paths.graduates}
        className="">
        View graduates
      </Link>

      
    </main>
    </>
    
  );
}

export default HomePage;
