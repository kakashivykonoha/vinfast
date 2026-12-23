import { useState } from "react";
import InterestCalculator2 from "./bank2";
import { Tableloan } from "./tableloanoutput";
export const Middleware=({CarInfo})=>{

//output ban đâu bằng 0 vậy thì update qua setoutput

return (<div>
<InterestCalculator2  CarInfo={CarInfo?CarInfo:''} />


</div>)
}