import Face from "../assets/facebook.png";
import Insta from "../assets/instagram.png";
import Git from "../assets/github.png";
import Style from "./Social.module.css"


function Social()
{
    return(
        <>
        <img className={Style.FB} src={Face} height={45} width={45}/>    
         
        <img className={Style.IG} src={Insta} height={50} width={50}/>
        <img className={Style.G} src={Git} height={50} width={50} />
        
        </>);
        

}

export default Social