import React from 'react'
import Blog from './Blog'

export default function SideBar({blogs,HeartImg,HeartImg2,set}) {
  return (
    <div className='col-md-8'>
      <div className="card container mt-5 mb-5">
        <div>
          <table className="table mb-0">
            <thead>
              <tr>
                <th>Items</th>
                <th>Current Bid</th>
                <th>Time Left</th>
                <th>Bid Now</th>
              </tr>
            </thead>
            <tbody>
                {
                  blogs.map((blog)=><Blog key={blog.id} blog={blog} HeartImg={HeartImg} HeartImg2={HeartImg2} set={set}></Blog>)
                }
                </tbody>
                </table>
        </div>
      </div>
    </div>
  )
}
