import React from 'react'
import InitialState from './InitialState';
import CardBodyInnerText from './CardBodyInnerText';

export default function SideBar2({HeartImg3,blogs,idOfBid,BtnClose}) {
  function totalAmount() {
    let sum = 0;
    idOfBid.map((idOf)=>{sum = sum + blogs[idOf-1].currentBidPrice})
    return sum
  }
  let Component;
if (idOfBid<1) {
  Component = InitialState
}
else{
  Component = CardBodyInnerText
}
  return (
    <div className='col-md-4'>
      <div className="container mt-5">
  <div className="card p-2">
    <div className="card-header d-flex justify-content-center p-3 gap-2"><img src={HeartImg3} style={{height:"30px",width:"30px",cursor:"pointer"}} alt="" />
    <h5 className='text-primary m-0 p-0 h4'>Favorite Items</h5>
    </div>
    <Component blogs={blogs} idOfBid={idOfBid} BtnClose={BtnClose}></Component> 
    <div className="card-footer d-flex justify-content-between"><b>Total Bids Amount:</b><b>${totalAmount()}</b></div>
  </div>
</div>
    </div>
  )
}
