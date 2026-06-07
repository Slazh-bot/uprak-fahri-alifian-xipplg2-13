import Notif from "./notif";
import Message from "./message";
import Theme from "./theme";

export default function TaMain() {
    
    return(

        <div className=" ml-17 flex gap-5 mt-8" >
            <Theme/>
            <Notif/>
            <Message/>
        </div>

    )

}