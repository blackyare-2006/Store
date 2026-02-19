import { assets } from "../assets/assets";
import { useDispatch } from "react-redux";
import { addItemTocart, calculatetotalprice, Calculatetotalquantity } from "../redux/reduce/cart";
import { BsFillCartCheckFill } from "react-icons/bs";
import { IoStar } from "react-icons/io5";


import toast, { Toaster } from 'react-hot-toast'



function ProductList({ items }) {
    const dispatch = useDispatch()


    const handleAddToCart = () => {
        dispatch(addItemTocart(items))
        dispatch(calculatetotalprice())
        dispatch(Calculatetotalquantity())

        toast.success('Added to the cart', {
            position: "top-right"
        })
    }





    return <div>




        <div className="  bg-cyan-600 text-white w-75 h-85 shadow-2xl  rounded-2xl  ">
            <img className="w-75 h-50 rounded-md" src={items.Image} alt="" />
            <div className=" relative w-70 h-70 text-left ml-3  ">

                <p className="font-bold flex justify-between items-center   ">{items.name} <p className="flex"> <IoStar /> <IoStar /> <IoStar /> <IoStar /></p></p>
                <p>{items.description}</p>

                


                <p className="font-bold absolute left-1 bottom-40   ">${items.price}</p>
                <p onClick={handleAddToCart} className="bg-white text-cyan-700 px-4 py-1 absolute right-2 bottom-40   rounded-md"><BsFillCartCheckFill />
                </p>
            </div>
        </div>


        <Toaster />


    </div>


}
export default ProductList




