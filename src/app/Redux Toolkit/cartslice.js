import { createSlice } from '@reduxjs/toolkit'
import { toast } from 'react-toastify';

var cartData = JSON.parse(localStorage.getItem('cart'));

const initialState = {
    Cart: cartData ? cartData : [],
}

export const CartSlice = createSlice({
    name: 'cartbox',
    initialState,
    reducers: {

        addtoCart: (state, action) => {

            var cheakCart = state.Cart.filter((v)=>{
                if(v.id == action.payload.id){
                    return v;
                }
            })
            if(cheakCart.length == 0){
                const data = {
                    id : action.payload.id,
                    name : action.payload.name,
                    price : action.payload.price,
                    image : action.payload.image,
                    quantity :1
                }

           
            const newData=[data , ...state.Cart]
            state.Cart = [newData]
            localStorage.setItem('cart',JSON.stringify(newData))
            toast.success('add to cart successfull !')
        } 
        else{

        }

        },

        updateCart: (state, action) => {
            state.value += action.payload
        },

        deletCart: (state, action) => {
            state.value += action.payload
        },


    },
})

// Action creators are generated for each case reducer function
export const { addtoCart, updateCart, deletCart } = CartSlice.actions

export default CartSlice.reducer