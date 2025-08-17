import { createSlice } from "@reduxjs/toolkit";

const AuthSlice=createSlice({
    name:"auth",
    initialState:{isLoggedIn:false,token:null,userId:null},
    reducers:{
        login(state,action){
            state.isLoggedIn=true;
            state.token=action.payload.token;
            state.userId=action.payload.userId;
        },
        logout(state){
            state.isLoggedIn=false;
            state.token=null;
            state.userId=null;
        }
    }
});

export const {login,logout}=AuthSlice.actions;
export default AuthSlice.reducer;