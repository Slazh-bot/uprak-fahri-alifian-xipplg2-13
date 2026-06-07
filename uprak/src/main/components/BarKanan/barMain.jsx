import BarTrend from "./BarTrend"
import BarCuaca from "./BarCuaca"
import BarLagu from "./BarLagu"

export default function BarKanan() {
    
return(

<div className="grid w-fit gap-4 mt-7 ml-4 h-120  ">

<BarTrend/>
<BarCuaca/>
<BarLagu/>

</div>

)


}