
import { useState } from "react";
export default function Home(){
    const [img1, setImg1] = useState('/images/ALISON-ART1.jpeg');
    const [img2, setImg2] = useState('/images/ALISON-ART2.jpeg');
    return(
        <div>
            <img src={img1}/>
            <img src={img2}/>
        </div>
    )
}