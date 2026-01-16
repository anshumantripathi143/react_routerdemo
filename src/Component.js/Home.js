import { useContext } from "react";
import UserContext from "../Context/UserContext";

function Home(){
    const user =useContext(UserContext);
    return(
        <div>
            <h2>Name:{user.name}</h2>
            <h3>Role:{user.role}</h3>
        </div>
    );
}

export default Home;