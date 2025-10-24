import React, { useState } from 'react'
import { Button, QRCode, Input, message } from 'antd'

const App = () => {
  const [qrValue, setQrValue] = useState('')
  const [inputValue, setInputValue] = useState('')
  const handleGenerate = () => {
    if (!inputValue.trim()) {
      message.error('Please enter a valid URL or text.')
      return
    }
    setQrValue(inputValue)
  }
  const handleDownload = () => {
    const originalCanvas = document.querySelector('canvas')
    if (!originalCanvas) {
      message.error('QR code not available.')
      return
    }

    const originalSize = originalCanvas.width
    const borderSize = 40
    const newSize = originalSize + borderSize * 2

    const canvas = document.createElement('canvas')
    canvas.width = newSize
    canvas.height = newSize

    const ctx = canvas.getContext('2d')

    ctx.fillStyle = '#FFFFFF'
    ctx.fillRect(0, 0, newSize, newSize)
    ctx.drawImage(originalCanvas, borderSize, borderSize)
    const url = canvas.toDataURL('image/png')
    const link = document.createElement('a')
    link.href = url
    link.download = 'qr-code.png'
    link.click()
  }

  return (
    <div className='bg-gray-100 h-screen py-12 flex gap-6 flex-col items-center justify-center'>
      <h1 className='text-3xl font-bold text-gray-800'>QR Code Generator</h1>

      {/* Input Box */}
      <Input
        placeholder='Enter URL or text'
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        className='w-80 p-2'
      />

      {/* QR Code Display */}
      <div className='rounded-xl p-5 bg-white shadow-xl w-fit hover:scale-105 transition-transform duration-100'>
        <QRCode
          value={qrValue || '-'}
          size={200}
          color='#000000'
          bgColor='#ffffff'
        />
      </div>

      {/* Buttons */}
      <div className='flex gap-4'>
        <Button type='primary' onClick={handleDownload}>
          Download QR
        </Button>
        <Button onClick={handleGenerate}>
          Generate QR
        </Button>
      </div>
    </div>
  )
}

export default App
