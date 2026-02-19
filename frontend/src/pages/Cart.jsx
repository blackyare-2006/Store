import Header from "../components/Header"
import { CiCirclePlus } from "react-icons/ci";
import { CiCircleMinus } from "react-icons/ci";
import { MdDelete } from "react-icons/md";
import { useSelector, useDispatch } from "react-redux";
import toast, { Toaster } from 'react-hot-toast'
import { removeItemFromCart, increasment, decreament, calculatetotalprice, Calculatetotalquantity } from "../redux/reduce/cart";
import PriceCart from "./PriceCart";


function Cart() {
    const AllItems = useSelector((state) => state.cart.items)
    const dispatch = useDispatch()
    const handleRemoveItem = (deka) => {
        dispatch(removeItemFromCart(deka))
        dispatch(calculatetotalprice())
        dispatch(Calculatetotalquantity())
        toast.success('item removed', { position: "top-right" })
    }

    const handleIncreasment = (deka) => {
        dispatch(increasment(deka))
        dispatch(calculatetotalprice())
        dispatch(Calculatetotalquantity())
    }

    const handledecreament = (deka) => {
        dispatch(decreament(deka))
        dispatch(calculatetotalprice())
        dispatch(Calculatetotalquantity())
    }
    return <div className="mt-10">

        <Header />
        {AllItems.map((deka) => {
            return <div className="pt-20 px-17 flex items-center justify-around border-b-2 border-gray-300 p-1">
                <img className="w-20 rounded-md" src={deka.Image} alt="" />

                <span>${deka.price}</span>

                <div className="flex gap-7">

                    <span onClick={() => handledecreament(deka)} className="text-2xl "><CiCircleMinus /> </span>

                    <span className="font-bold">{deka.quantity}</span>

                    <span onClick={() => handleIncreasment(deka)} className="text-2xl "><CiCirclePlus /></span>

                </div>

                <span onClick={() => handleRemoveItem(deka)} className="text-2xl text-red-700 "><MdDelete /></span>

            </div>
        })}
        <Toaster /> <PriceCart />
    </div>

} export default Cart