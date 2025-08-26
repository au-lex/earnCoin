import React from 'react'
import Header from './Header'
import Sidebar from './Sidebar'


const PageLayout: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#141414]">
      <section className="flex">

      <Header />
      <Sidebar />
      </section>
      <main className="ml-[20%] pt-30 p-6">
        {children || (
          <div>
            <h3 className='text-2xl text-gray-800 font-bold mb-4'>Page Content</h3>
            <p>This is where your page content will appear. The header and sidebar are fixed and will remain visible when scrolling.</p>
          </div>
        )}
      </main>
    </div>
  )
}

export default PageLayout