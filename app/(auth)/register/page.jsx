import React from 'react'

import RegisterForm from './_component/RegisterForm'

const RegisterPage = () => {
  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: "url('/aboutImage/about.jpg')" }}
    >
      {/* Form container */}
      <div className="bg-white/80 backdrop-blur-md shadow-xl rounded-2xl p-10 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">RENT A CAR</h1>
        <RegisterForm />
      </div>
    </div>
  )
}

export default RegisterPage
