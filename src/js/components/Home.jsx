import React from "react";

//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";

//create your first component
import { useState } from 'react';

function Home() {
    const [color, setcolor] = useState("none")
    return (
        <div className="semaforo">
			<button className="btn-red"
			style={{backgroundColor: color === "red" ? "rgb(255, 0, 0)": "rgb(88, 0, 0)" }}
			onClick={()=> setcolor("red")}>				
			</button>

			<button className="btn-yellow"
			style={{backgroundColor: color === "yellow" ? "rgb(206, 206, 14)": "rgb(80, 80, 6)" }}
			onClick={()=> setcolor("yellow")}>
			</button>

			<button className="btn-green"
			style={{backgroundColor: color === "green" ? "rgb(0, 255, 0)": "rgb(0, 88, 0)" }}
			onClick={()=> setcolor("green")}>

			</button>
		</div>
    );
}

export default Home;