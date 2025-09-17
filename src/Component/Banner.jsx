import React from 'react'

export default function Banner({BannerImg}) {
  return (
    <div>
    <div style={{width:"100%",height:"80vh",position:"relative"}}>
      <img src={BannerImg} style={{width:"100%",height:"80vh"}} >
      </img>
      <div className='w-100 h-100' style={{position:"absolute",top:"0%"}}>
        <div className='container h-100'>
            <div className="d-flex flex-column justify-content-center align-items-start w-100 h-100">
                <div className="text-white" style={{width:"40%"}}>
                <h1 className='my-4'>Bid on Unique Items from Around the World</h1>
                <h5 className='my-4'>Discover rare collectibles, luxury goods, and vintage treasures in our curated auctions</h5>
                <button style={{borderRadius:"30px"}} className='p-2 px-3 fw-normal h5 text-dark'>Explore Auctions</button>
                </div>
            </div> 
        </div>  
      </div>
    </div>
    </div>
  )
}
