import React from 'react'

export default function Footer() {
  return (
    <div className='d-flex flex-column gap-2 align-items-center p-4 pt-5'>
          <h3 className='text-primary h3'>Auction<span className='text-warning'>Gallery</span></h3>
            <div className="d-flex gap-2">
                <h3 className='h5'>Bid.</h3>
                <h3 className='h5'>Win.</h3>
                <h3 className='h5'>Own.</h3>
            </div>
            <div className="d-flex gap-4">
                <h4 className='h4'>Home</h4>
                <h4 className='h4'>Auctions</h4>
                <h4 className='h4'>Categories</h4>
                <h4 className='h4'>How to works</h4>
            </div>
            <p>© 2025 AuctionHub. All rights reserved.</p>
    </div>
  )
}
