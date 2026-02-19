import { configureStore, combineReducers } from "@reduxjs/toolkit";
import cartSlice from '../reduce/cart'
import {persistReducer} from 'redux-persist'
import storage from 'redux-persist/lib/storage'

const configpersist = {
    'key': 'root',
    storage
}

const reducers = combineReducers({

     cart : cartSlice

})


const persistReducers = persistReducer(configpersist, reducers) 





const store = configureStore({
    reducer: persistReducers
       
    
})
export default store