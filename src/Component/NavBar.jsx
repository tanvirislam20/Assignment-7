import React from 'react'

export default function NavBar({Notification,User}) {
  return (
    <div>
      <nav className="navbar navbar-expand-sm">
  <div className="container d-flex justify-content-between p-2">
    <h3 className='text-primary'>Auction<span className='text-warning'>Gallery</span></h3>
    <div className="gap-4 d-flex">
        <b>Home</b>
        <b>Auctions</b>
        <b>Categories</b>
        <b>How to works</b>
    </div>
    <div className="d-flex gap-5">
      <img src={Notification} className='rounded-circle' height="30" width="30" alt="" />
      <img src={User} className='rounded-circle' height="30" width="30" alt="" />
    </div>
  </div>
</nav>
    </div>
  )
}
