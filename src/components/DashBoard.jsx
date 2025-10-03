import React from 'react'
import { useNavigate } from 'react-router-dom'

function DashBoard() {
  const navigate = useNavigate();
  return (
    <div>
      <button onClick={()=>navigate("/postrequest")} className='border'>
        Post request
      </button>
      <button onClick={()=>navigate("/getyourpostrequest")} className='border'> 
        Your requests
      </button>

       <button onClick={()=>navigate("/getAllRequest")} className='border'> 
        ALL requests
      </button>
    </div>
  )
}

export default DashBoard