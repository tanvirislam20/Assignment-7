import { useEffect, useState } from 'react'
import './App.css'
import BannerImg from './assets/Banner-min.jpg'
import NavBar from './Component/NavBar'
import Banner from './Component/Banner'
import Main from './Component/Main'
import HeartImg from './assets/heart-regular-full.svg'
import HeartImg2 from "./assets/heart-solid-full.svg"
import HeartImg3 from "./assets/heart-regular-full(1).svg"
import Toast from './Component/toast'
import Notification from "./assets/bell-regular-full (1).svg";
import User from "./assets/user-regular-full.svg";
import Footer from './Component/Footer'

function App() {
  
  
  const [blogs,setBlogs] = useState([])
  useEffect(()=>{fetch("blog.json").then((res) => res.json()).then((data) => setBlogs(data))},[])
  
  const [idOfBid,setIdOfBid] = useState([])
    const [removeIdOfBid,setRemoveIdOfBid] = useState([])

    function set(prop) {
      if (!idOfBid.includes(prop)) {
            setIdOfBid([...idOfBid,prop])
      }

    }


    function BtnClose(params) {
      setIdOfBid(idOfBid.filter(e => e!==params))
      setRemoveIdOfBid([...removeIdOfBid,params])
    }

  return (
    <div>
      <NavBar Notification={Notification} User={User}></NavBar>
      <Banner BannerImg={BannerImg}></Banner>
      <Toast idOfBid={idOfBid} removeIdOfBid={removeIdOfBid}></Toast>
      <Main key={blogs.id} blogs={blogs} HeartImg={HeartImg} HeartImg2={HeartImg2} HeartImg3={HeartImg3} set={set} idOfBid={idOfBid} BtnClose={BtnClose}></Main>
      <Footer></Footer>
    </div>
  )
}

export default App
