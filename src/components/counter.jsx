import { useState } from "react";

const Counter = () =>{

    const[count,setCount] = useState(0);
    
     
    const counting = () => {

        setCount(count+1);
    }
    
    return(
        <>
<h2 className="bg-amber-950 text-3xl text-center text-white">Counter functioning...</h2>


<div className="text-center bg-orange-200 vh-100 h-200" >
<div>
<h3 className="p-25">{count}</h3>
</div>

<div>
    <button onClick={counting} className="bg-amber-500  p-2 rounded-2xl">Increment</button>
    </div>

    </div>        
    </>
    )
}
export default Counter;