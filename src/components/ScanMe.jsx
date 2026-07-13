import React from 'react'
import scanme from '../assets/scanme.jpeg'

const ScanMe = () => {
  return (
    <div>
      <div className="font-proxima-nova text-center py-1 px-6 gap-[16px] flex flex-col items-center justify-center ">
        <h1 className = "font-proxima-nova text-[31px] text-[#0C6967] ">Scan the QR code</h1>
        <p className = "font-proxima-nova text-[20px] text-[#252D43]">You can also check the allergy advices using your phone as well</p>
      </div>
      <div className="flex justify-center items-center">
        <img src={scanme} alt="QR Code" className="w-[192px] h-[230px] p-6" />
      </div>
    </div>
  )
}

export default ScanMe
