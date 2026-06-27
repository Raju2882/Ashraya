import React, { useState } from "react";
import "./Nearby.css";
import { FaRoad, FaMapMarkerAlt, FaExternalLinkAlt } from "react-icons/fa";

function Nearby(){

const places=[
{
title:"Doddaballapur Town",
type:"Town",
time:"10 Min",
category:"place",
icon:<FaMapMarkerAlt/>
},
{
title:"STRR Highway",
type:"Highway",
time:"8 Min",
category:"highway",
icon:<FaRoad/>
},
{
title:"Kempegowda Airport",
type:"Airport",
time:"25 Min",
category:"place",
icon:<FaMapMarkerAlt/>
},
{
title:"KIADB Industrial Area",
type:"Industrial",
time:"15 Min",
category:"place",
icon:<FaMapMarkerAlt/>
},
{
title:"Satellite Town Ring Road",
type:"Highway",
time:"5 Min",
category:"highway",
icon:<FaRoad/>
},
{
title:"Yelahanka",
type:"City",
time:"20 Min",
category:"place",
icon:<FaMapMarkerAlt/>
}
];

const [filter,setFilter]=useState("all");

const filtered=filter==="all"
?places
:places.filter(item=>item.category===filter);

return(

<section className="nearby-section">

<div className="container">

<div className="nearby-heading">

<div className="nearby-tag">
<span></span>
LOCATION ADVANTAGES
</div>

<h2>What's Nearby</h2>

<p>
Everything you need is just minutes away from Ashraya Arika.
</p>

</div>

<div className="nearby-filter">

<button
className={filter==="all"?"active":""}
onClick={()=>setFilter("all")}
>
All
</button>

<button
className={filter==="highway"?"active":""}
onClick={()=>setFilter("highway")}
>
Highway
</button>

<button
className={filter==="place"?"active":""}
onClick={()=>setFilter("place")}
>
Nearby Places
</button>

</div>

<div className="row g-4">

{filtered.map((item,index)=>(

<div className="col-lg-6" key={index}>

<div className="nearby-card">

<div className="nearby-icon">
{item.icon}
</div>

<div className="nearby-content">

<h5>{item.title}</h5>

<p>{item.type}</p>

</div>

<div className="nearby-time">

{item.time}

</div>

</div>

</div>

))}

</div>

<div className="maps-btn">

<a
href="https://maps.google.com"
target="_blank"
rel="noreferrer"
>

<FaExternalLinkAlt/>

Open on Google Maps

</a>

</div>

</div>

</section>

);

}

export default Nearby;