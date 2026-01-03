import K from "../assets/KK.jpeg"
import Styles from "./Pfp.module.css"
function Pfp()
{
    return(
        <img className={Styles.Pf} src={K} height={540} width={540} alt="" />
    );
    
}

export default Pfp