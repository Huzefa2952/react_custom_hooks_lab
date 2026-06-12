import { useLocalStorage } from "../hooks/useLocalStorage";

function Form() {
  // Connect custom hook to form fields
  // Use "name" and "serviceNumber" as keys respectively
  const [name, setName] = useLocalStorage("name", "");
  const [serviceNumber, setServiceNumber] = useLocalStorage("serviceNumber", "");

  return (
    <div>
      <h2>Service Form</h2>
      <form style={{ display: "flex", flexDirection: "column" }}>
        <label htmlFor="name">Name:</label>
        <input 
          type="text" 
          data-testid="name" 
          value={name || ""} 
          onChange={(e) => setName(e.target.value)}
        />
        
        <label htmlFor="service">Service Number:</label>
        <input 
          type="text" 
          data-testid="service" 
          value={serviceNumber || ""} 
          onChange={(e) => setServiceNumber(e.target.value)}
        />
      </form>
      
      <h4>{name ? `Welcome, ${name}!` : "Enter your name"}</h4>
    </div>
  );
}

export default Form;