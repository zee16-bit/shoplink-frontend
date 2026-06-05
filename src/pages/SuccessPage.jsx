import axios from 'axios';
import React, { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom';


const SuccessPage = () => {
    const [searchParams] = useSearchParams()
    useEffect(() => {
        const reference = searchParams.get("reference")
        axios.get(
            `http://localhost:5000/api/payment/verify/${reference}`
        )
    }, []);
  return (
    <div>
        <h1>verifying payment</h1>
    </div>
  )
}

export default SuccessPage