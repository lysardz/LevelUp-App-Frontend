import { getCurrentYear } from "../utils/date.js";

/**
 * Form to add a graduate. Connects to: POST /api/graduates
 * Design: levelup-designs/{desktop,mobile}/create_graduate_page.png
 */
function CreateGraduatePage() {
  //set the elements up with an array
  const inputs = [
    {id:"first-name",label:"Name", inputType:"text",name:"firstName"},
    {id:"last-name",label:"Surname", inputType:"text",name:"lastName"},
    {id:"phone",label:"Phone Number", inputType:"tel",name:"phoneNumber"},
    {id:"email",label:"Email Address", inputType:"email",name:"emailAddress"},
    {id:"birth-date",label:"Date of Birth", inputType:"date",name:"dateOfBirth"}
  ]

  const inputElements = inputs.map((input)=>{
    return <label className="input-field" for={input.id}>
      {input.label}
      <input id={input.id} type={input.inputType} name={input.name}></input>
    </label>
  })

  return (
    
    <section className="create-graduate-section">
      
        <p className="text-lg">Level Up {getCurrentYear()}</p>
        
        <h1 className="heading retro-stripes text-7xl md:text-4xl ">Create Graduate</h1>

        <form className="graduate-form">
          {/* array of input elements */}
          {inputElements}
        </form>  
        
        
      
      
      {/* TODO: Recreate the design and send the form to the API. */}
    </section>
  );
}

export default CreateGraduatePage;
