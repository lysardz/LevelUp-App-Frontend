import { getCurrentYear } from "../utils/date.js";

/**
 * Form to add a graduate. Connects to: POST /api/graduates
 * Design: levelup-designs/{desktop,mobile}/create_graduate_page.png
 */
function CreateGraduatePage() {
  return (
    
    <section className="create-graduate-section">
      
        <p className="text-lg">Level Up {getCurrentYear()}</p>
        
        <h1 className="heading retro-stripes text-7xl md:text-4xl">Create Graduate</h1>
          
       
        
        
      
      
      {/* TODO: Recreate the design and send the form to the API. */}
    </section>
  );
}

export default CreateGraduatePage;
