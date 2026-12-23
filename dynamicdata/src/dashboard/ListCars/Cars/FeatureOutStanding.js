import { useEffect, useState } from "react";
const domain=process.env.REACT_APP_Domain
const FeatureOutstanding=({id})=>{
const [form, setForm] = useState({
  name: ""});
  const [Error,setError]=useState(null)
const [Feature,setFeature]=useState([])
const handleChange = (e) => {
  setForm({
    ...form,
    [e.target.name]: e.target.value,
  });
};

useEffect(()=>{
//try catch để block error
const fetchFeature = async()=> {try {
const res= await fetch(`${domain}/api/addfeature/${id}`);

if(!res.ok ) throw new Error ("Không có dữ liệu trả về")
const data=await res.json()
const result = Object.entries(data).map(([name, active]) => ({
  name,
  active
}));

setFeature(result)
} 
catch(err){
  console.log(err.message)
  setError(err.massage)
}}
fetchFeature()},[])

 const handleSubmit =(e) => {
    e.preventDefault();
    
const sendFeature=async()=>{
    try {
      const res = await fetch(`domain/api/addfeature/${id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({form,id}),
      });

      if (!res.ok) {
        throw new Error("Failed to add feature");
      }

      const data = await res.json();

    setFeature((prev) => [...prev, data]);
setForm({
        name: "",
        equipped: false,
      });

      console.log("Added successfully:", data);
    } catch (error) {
      console.error("Error:", error);
    }}
    sendFeature()}
 const handleActive = (f,name) => {
  f.preventDefault()
const active = f.target.checked ? 1 : 0;

const selected = Feature.find(
  item => item.name === name
  
  );
const update = {
    ...selected,
    active: active
  };
console.log(update)
  const setting = {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(update)
  };


  const sendActive = async () => {
    try {
      const res = await fetch(
        `${domain}/api/addfeature/${id}`,
        setting
      );

      if (!res.ok) throw new Error("Gửi dữ liệu thất bại");

      const data1 = await res.json();
      const result = Object.entries(data1).map(([name, active]) => ({
  name,
  active
}));

setFeature(result)
    
    } catch (err) {
      console.log(err);
    }
  };

  sendActive();
};
return (<div style={{border: "1px solid black",padding:'10px'}}>
  <form>
    <h6>Thêm tính năng nổi bật</h6>
    <input name="name" value={form.name} placeholder="viet lien khong dau" onChange={handleChange} />
    <button type='submit' onClick={handleSubmit}>submit</button>
  </form>
<div style={{display:"flex", gap:"20px"}}>{!Error&&Feature.map(item=><div style={{display:"flex",gap:"10px"}}>{item.name}<input checked={item.active===1} type='checkbox' onChange={(f) => handleActive(f, item.name)}></input></div>)}</div>
</div>);}
export default FeatureOutstanding