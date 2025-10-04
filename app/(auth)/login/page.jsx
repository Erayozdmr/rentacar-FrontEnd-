import React from 'react'
import LoginForm from './_component/LoginForm'

const LoginPage = () => {
  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: "url('/aboutImage/about.jpg')" }}
    >
      {/* Form container */}
      <div className="bg-white/80 backdrop-blur-md shadow-xl rounded-2xl p-10 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">RENT A CAR</h1>
        <LoginForm />
      </div>
    </div>
  )
}

export default LoginPage
