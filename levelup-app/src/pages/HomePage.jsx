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
      <div className="logo">
        <img  src="/assets/logos/softserve-logo.webp" alt="logo"/>
      </div>
      
      {/*
          Current plan:
          I want to try to put the content in an overlapping grid cell
          The cover illustration needs to be above the stripes. But the stripes is a css gradient with it's own settings
          I am going to try to put the stripes on a div, and put it at the bottom of the flex container for the level up image and button
          Then I want that container and the cover illustration in the same grid cell, and use justify and align self to position everything
          And see if I can get some overlapping effect

          I was looking up flexbox and grid cell overlapping, and came across this article:
          https://medium.com/@JonWongCodes/overlapping-and-positioning-using-css-grid-5de7b1f09335

          So I will try to use the same logic here. 
          Keep in mind that mobile has the two elements stacked on top of each other, 
          but first I just want to try to make it overlap

          Right now I have the elements overlapping! Even if everything is off...
          
      */}
      <section className="content-container">
       
        {/* First grid cell for the level up content*/}
        <div className="level-up-cell">
          <div className="level-up-container">
            <img  src="/assets/logos/time-to-level-up.webp"/>
          
            <Link
              to={paths.graduates}
              className="btn-layout text-pixel rounded-full bg-rocket-red text-2xl text-orbit-green">
              View graduates
              <img src="/assets/icons/rocket_white.webp" alt="rocket icon"/>
            </Link>
          </div>
          
          
          
        </div>
        {/*Second grid cell Decided to make a cell for the stripes */}
        <div className="stripe-cell retro-stripes" style={{height:"100px", width:"cover",}}></div>
        {/* Third grid cell - the cover illustration image  */}
        <div className="cover-img-cell">
          <img  src="/assets/illustrations/cover.webp" alt="Man and Woman with scifi goggles"/>
        </div>
        
      </section>
      
      
    </main>
    </>
    
  );
}

export default HomePage;
