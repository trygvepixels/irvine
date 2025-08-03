'use client'

import { FaCartPlus } from 'react-icons/fa'
import { useCartStore } from '@/lib/cartStore'
import { useSession, signIn } from 'next-auth/react'
import { FaShoppingCart, FaEye } from "react-icons/fa";

export default function AddToCart({ product }) {
  const { data: session } = useSession()
  const add = useCartStore((s) => s.add)

  const handleAdd = () => {
    // if (!session) {
    //   alert('Please login to add items to cart.')
    //   signIn('google') // Or show login modal if using credentials
    //   return
    // }

    add({ ...product })
  }

  return (
    <button
      onClick={handleAdd}
      className="py-0.5 flex items-center gap-1 bg-[#E88A1E] text-gray-50 text-sm px-3 py-1 rounded-md shadow cursor-pointer hover:scale-105 transition-all ease-in-out "
    >
                <FaShoppingCart className="text-xs" />

       Add
    </button>
  )
}
