import { connectDB } from '@/lib/mongoose'
import { FurnitureProduct } from '@/models/FurnitureProduct'
 
export async function DELETE(_, { params }) {
  await connectDB()
  await FurnitureProduct.findByIdAndDelete(params.id)
  return Response.json({ success: true })
}
