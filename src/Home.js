import { useEffect, useState } from "react";



function Home(){
    const [users,setUsers] = useState([]);
    const [loading,setLoading] = useState(true);

    useEffect(()=>{
        fetch('https://jsonplaceholder.typicode.com/users')
        .then((res)=> res.json())
        .then((data)=>{
            setUsers(data);
            setLoading(false);
        });
    })

if(loading) return <h2 style={{textAlign:'center'}}>loading...</h2>;

return (
    <div style={{textAlign:'center',marginTop:'50px'}}>
        <h1>Users List</h1>
        <ul style={{listStyle:'none'}}>
            {users.map((user)=>(
                 <li key={user.id} style={{margin:'10px',fontSize:'18px'}}>
                    {user.name} - {user.email}</li>))}
        </ul>
    </div>
);
}
export default Home;