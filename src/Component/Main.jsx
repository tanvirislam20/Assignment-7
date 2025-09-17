import React from 'react'
import SideBar from './SideBar'
import SideBar2 from './SideBar2'

export default function Main({blogs,HeartImg,HeartImg2,HeartImg3,set,idOfBid,BtnClose}) {
  
  return (
    <div  style={{backgroundColor:"#EBF0F5"}}>
    <h3 className='container pt-5'>Active Auctions</h3>
          <h6 className='container'>Discover and bid on extraordinary items</h6>
    <div className='container'>
      <div className="row g-5">
        <SideBar key={blogs.id} blogs={blogs} HeartImg={HeartImg} HeartImg2={HeartImg2} set={set}></SideBar>
        <SideBar2 key={blogs.id} HeartImg3={HeartImg3} blogs={blogs} idOfBid={idOfBid} BtnClose={BtnClose}></SideBar2>
      </div>
    </div>
    </div>    
  )
}