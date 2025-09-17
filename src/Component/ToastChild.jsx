import React from 'react'

export default function ToastChild({value}) {

  return (
    <div className="toast show p-0">
    <div className="toast-header border-0 d-flex justify-content-end me-2 mt-1 p-0">
      <button type="button" className="btn-close p-0" data-bs-dismiss="toast"></button>
    </div>
    <div className="toast-body p-0 m-0">
      <p className="m-1 ms-3 pb-2">Items {value} to your Favorite Lists</p>
    </div>
  </div>
  )
}
