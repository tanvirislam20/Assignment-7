import React from 'react'
import ToastChild from './ToastChild'

export default function Toast({idOfBid,removeIdOfBid}) {

  const Added = "Added"
  const Removed = "Removed"


  return (
    <div id='myToast' style={{ position: "fixed",
  top: "11px",
  right: "4%",
  zIndex:1}} className='d-flex flex-column gap-2'>

           { idOfBid.map(()=><ToastChild value={Added}></ToastChild>)}
                 { removeIdOfBid.map(()=><ToastChild value={Removed}></ToastChild>)}


    </div>
  )
}