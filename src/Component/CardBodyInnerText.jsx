import React from 'react'
import CardBodyInnerTextChild from './cardBodyInnerTextChild'

export default function CardBodyInnerText({blogs,idOfBid,BtnClose}) {
   
  return (
    <div  className="card-body p-2 gap-2 d-flex flex-column">
     {
     
      idOfBid.map((idOf)=><CardBodyInnerTextChild key={blogs[idOf-1].id} blog={blogs[idOf-1]} BtnClose={BtnClose}></CardBodyInnerTextChild>)
    }
    </div>
  )
}
