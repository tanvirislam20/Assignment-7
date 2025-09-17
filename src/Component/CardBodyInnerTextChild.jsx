import React from 'react'

export default function CardBodyInnerTextChild({blog,BtnClose}) {
    

    return (
   <div className='border rounded p-2 w-100 d-flex gap-2 align-items-center' style={{position:"relative"}}>
    <div className='rounded' style={{border:"1px solid black"}}>
        <img src={blog.image} style={{aspectRatio:1,width:"50px"}} className='rounded' alt="" />
    </div>
    <div className='d-flex flex-column justify-content-between' style={{width:"65%"}}>
        <p className='w-50 p-0 m-0' style={{  overflow: "hidden",  whiteSpace: "nowrap", fontSize:".8rem"}}><b>{blog.title}</b></p>
        <p className="p-0 m-0" style={{fontSize:".6rem"}}>${blog.currentBidPrice}</p>
        <p className="p-0 m-0" style={{fontSize:".6rem"}}>Bids:{blog.Bids}</p>
    </div>
    <div>
    <button className='btn btn-close' onClick={()=>BtnClose(blog.id)} style={{aspectRatio:1,width:"15px"}} alt="" />
    </div>
    </div> 
  )
}
