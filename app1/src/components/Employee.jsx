export default function Employee(props){
    return(
        <>
        <h1>Employee details</h1>
        <p>Name : {props.name}</p>
        <p>Department : {props.department}</p>
        <p>Salary : {props.salary}</p>
        </>
    )
}