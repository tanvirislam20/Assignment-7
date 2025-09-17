import React, { useState } from 'react'



export default function Blog({blog,HeartImg,HeartImg2,set}) {

  const [img,setImg] = useState(HeartImg)
  function changeColour(i){
   setImg(HeartImg2)
    set(i)
  }
  
        
  

  return (
     
    <tr>
     <td className='p-3 d-flex gap-2'><img src={blog.image} style={{height:"40px",width:"40px"}} alt="" /><p>{blog.title}</p></td>
     <td className='p-3'>${blog.currentBidPrice}</td>
     <td className='p-3'>{blog.timeLeft}</td>
     <td className='p-3' onClick={()=>changeColour(blog.id)}><img src={img} style={{height:"20px",width:"20px",cursor:"pointer"}} alt="" />
     </td>
    </tr>
    
  )
}
