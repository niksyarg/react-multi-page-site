import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavBar from "./NavBar/NavBar";
import { Home, About, Services, Contact, NotFound } from "./Pages/Pages";

function App() {
  return (
    <BrowserRouter>
      {/* NavBar ზის Routes-ის გარეთ, რათა ყველა გვერდზე მუდმივად ჩანდეს */}
      <NavBar /> 
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        
        {/* თუ არცერთი ზედა გზა არ დაემთხვა, ჩაირთვება ეს როუტი */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;