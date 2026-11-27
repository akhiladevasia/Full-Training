import Welcome from "./Welcome"
export default function Person({name,job}){
    return(
        <div>
            <h2><Welcome/> Hello... {name}</h2>
            <p>Working as {job}</p>
        </div>
    )
}