"use client";

import { configureStore } from "@reduxjs/toolkit";

import sliderReducer from "@/slice/sliderSlice";

export const store = configureStore({
  reducer: {

    sliders: sliderReducer,

  
  },
});