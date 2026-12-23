import { Link } from "react-router-dom";
import { useState } from "react"
import { useNavigate } from "react-router-dom";
const domain=process.env.REACT_APP_Domain
export default function LoginForm(){
    const Navigate=useNavigate()
    const [login,setLogin]=useState({
email:'',
password:''
});
const [valuereturn,setReturn]=useState({})
const [Error,setError]=useState(null)
const handlechange=(e)=>setLogin({...login,[e.target.name]:e.target.value})
const [credentials,setCredentials]=useState({})           

const handleSubmit=e=>{
    e.preventDefault();
    const admin={
        method:"POST",
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify(login)
        
    }
    const Login=async()=> {try {const res=await fetch(`${domain}/login`,admin)
        if(!res.ok) throw new Error('Gửi tt Đăng nhập thất bại')
    const data=await res.json()

if(data.success==true){
    localStorage.setItem('jsontoken',data.accessToken)
   Navigate('/dashboard') 
}
setReturn([data])

        }
        catch(err){
            setError(err.messenge)
        }
    }
Login()
}

        return(
<div>
    <form className="login" method="post" onSubmit={handleSubmit}>
    <p>Trang đăng nhập admin</p>
    <input type="email" name="email" placeholder="youremail" onChange={handlechange}/><br></br><br></br>
    <input type="password" name="password" placeholder="mật khẩu" onChange={handlechange}/><br></br><br></br>
    <button type="submit">Đăng nhập</button><br></br>
    </form>
{/*         <p>Chưa có tài khoản </p>
    <Link to="/register">Đăng ký</Link>     */}
{Error}

</div>
    )
}