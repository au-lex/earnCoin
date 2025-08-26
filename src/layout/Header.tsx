import React from 'react'
import { 
  Search, 
  Menu, 
  ChevronDown, 
  Calendar,
  ThumbsUp,
  User,
  Tally2,
  WalletMinimal
} from 'lucide-react';
const Header: React.FC = () => {
  return (
    <>
    <section className="bg-[#141414] w-full h-[5rem] fixed   border-b border-b-[#333] flex items-center pl-[20rem]">

      <section className="nav  w-full flex justify-between items-center px-6">
      <div className="flex items-center space-x-4 1">
          {/* Search Bar */}
          <div className="relative flex items-center max-w-md w-full">
            <Search size={18} className="absolute left-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search"
           
              className="w-full bg-[#1f1f1f] border border-[#333] rounded-full pl-10 pr-4 py-2.5 text-gray-300 text-sm placeholder-gray-500 focus:outline-none focus:border-green-500 focus:bg-[#252525] transition-all duration-200"
            />
          </div>

          {/* Mobile Menu Button */}
          <button className=" text-[#ccc]  pt-3.5  rounded-full h-10 w-10 flex items-center justify-center
           hover:text-white hover:bg-gray-800  transition-all duration-200 ">
         
            <Tally2 size={30} className=" transform rotate-90" />
          </button>
        </div>


        <div className="flex items-center space-x-3 " >
          
          {/* Token Balance */}
          <div className="flex items-center space-x-2 bg-[#1f1f1f] border border-gray-700 rounded-lg px-4 py-2">
            <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-bold">T</span>
            </div>
            <span className="text-white text-sm font-medium">107.03753019</span>
            <ChevronDown size={14} className="text-gray-400" />
          </div>

          {/* Calendar/Schedule Button */}
          <button className="relative bg-green-500 hover:bg-green-600 p-3 rounded-full transition-all duration-200">
            <Calendar size={18} className="text-white" />
          </button>

          {/* Thumbs Up Button with Notification */}
          <button className="relative bg-gray-700 hover:bg-gray-600 p-3 rounded-full transition-all duration-200">
            <WalletMinimal size={18} className="text-white" />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
              4
            </span>
          </button>

          {/* User Profile */}
          <button className="bg-gray-600 hover:bg-gray-500 p-3 rounded-full transition-all duration-200">
            <User size={18} className="text-white" />
          </button>
        </div>
      </section>

    </section>

    </>
  )
}

export default Header
