import Button from "./components/Button.jsx";
import Pfp from "./components/Pfp.jsx";
import Name from "./components/Name.jsx";
import Description from "./components/Description.jsx";
import Contact from "./components/Contact.jsx";
import Hr from "./components/Hr.jsx"
import Social from "./components/Social.jsx";


function App()
{
    return(
        <div>
          <Pfp></Pfp>
          <br></br>
          <Name></Name>
          <Description></Description>
          <Contact></Contact>
          <Social></Social>
          <Hr></Hr>
          <Button></Button>
          

        </div>
    );
}
export default App
