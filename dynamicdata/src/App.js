import { RiRegisteredLine } from 'react-icons/ri'
import './App.css';

import { AppProvider } from './context/contextApi.js';
import Manageposts from './dashboard/ListCars/manageposts.js';
import ComponentA from './dashboard/ListCars/Cars/contextside.js';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { MdEnergySavingsLeaf } from "react-icons/md";
import { IoIosSettings } from 'react-icons/io';
import News2 from './news/news2.js';
import LoginForm from './login/login.js';
import RegisterPage from './login/register.js';
import DeclareCar from './dashboard/ListCars/declareCars.js';
import { AddnewProduct } from './dashboard/ListCars/manageproduct.js';
import { ListProducts } from './headerproduct/listproducts.js';
import CarsProduct from './productFontend/frontendproduct.js';
import Home from './home/home.js';
import CarsbyName from './productFontend/frontendproductbyName.js';
import { Menu } from './menu/menuproduct.js';
import Reel from './dashboard/reel/reel.js';
import ZaloButton from './zalo/zalo.js';
import AdminChat from './chatapp/adminchatapp.js';
import Chatapp from './chatapp/chatapp.js';
import LegalPage from './sercurity/security.js';

function App() {
  


/*     const [posts,setPosts]=useState([]) 
    const [table,setTables]=useState({licensefee:'',tax:'',inspectionfee:'',maintainroad:'', LiabilityInsurance:''})
    const [loan,setLoan]=useState({numberial:[''],principaldebt:[''],interestpermonth:[''],priceipaldebpermonth:[''],total:['']})  
 */
return (
<div >
{/* <h3>Xin thông báo</h3><p>Bây giờ là: <strong>{today}</strong></p> */}


<BrowserRouter>
  <Link to='/'><img src="https://res.cloudinary.com/dfpgpcaso/image/upload/v1788515210/vinfast_ot12kb.png" style={{width:"180px",height:"50px"}}></img></Link><span  style={{padding:"15px",fontSize: "15px",fontWeight:"bold",  fontFamily: "Arial, sans-serif"}}>Thịnh Cường<RiRegisteredLine/></span>
      <nav className='header-buttons'>
        <Link to="/" style={{fontWeight:"BOLD"}}>HOME</Link>
        <Link to="/products"style={{fontWeight:"BOLD"}}>SẢN PHẨM</Link>
            <Link to='/news2' style={{fontWeight:"BOLD"}}>TIN TỨC VF <MdEnergySavingsLeaf /></Link>
   {/*      <Link to='/bang-gia' style={{fontWeight:"BOLD"}}>BẢNG GIÁ</Link>  */}
        <Link className='login-header' to="/login" style={{ marginLeft: "auto" }}><IoIosSettings />Login</Link>
         
      </nav>

<ListProducts/>
{/* <NoteForm ></NoteForm> */}


      <Routes >

        {/* <Route path="/" element={<Header />} /> */}
        <Route path="/" element={<Home />} />
         <Route path="/products" element={<Menu/>} ></Route>
        <Route path="/login" element={<LoginForm />} />
        <Route path="/register" element={<RegisterPage/>} />
      <Route path="/dashboard/story" element={<Reel/>} />
      <Route path="/dashboard" element={<AddnewProduct/>} >
     
      <Route path="add" element={<DeclareCar/>}/>
      </Route>
      <Route path="/dashboard" element={<AddnewProduct/>} ></Route>
      <Route path="/dashboard/products/:namecar/:id" element={<ComponentA/>}>     </Route>
      <Route path="/dashboard/posts" element={<AppProvider><Manageposts/></AppProvider>} ></Route>
      <Route path="/products/:namecar/:id" element={<CarsProduct/>}></Route> 
       
<Route path="dashboard/messengeradmin" element={<AdminChat/>}></Route>
      <Route path="/news2" element={<News2/>}></Route> 
      <Route path="/security" element={<LegalPage/>}></Route> 
      <Route path="type/:namecar" element={<CarsbyName/>}/>
      </Routes>
   
      
</BrowserRouter>


<button onClick={() => window.location.href = "tel:0969246936"} className="call-fixed">
  📞 Gọi
</button>
<ZaloButton/>
<Chatapp/>
</div>
)
}

    
  


export default App;
{/* Nếu prop có nhiều dữ liệu
<Product title="A book" price={29.99} id="p1" />
 or
const productData = {title: 'A book', price: 29.99, id: 'p1'}
<Product data={productData} /> */}