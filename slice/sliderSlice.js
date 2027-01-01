import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import { toast } from "react-toastify";

export const fetchSliderById = createAsyncThunk(
  "sliders/fetchSliderById",

  async (id) => {
    try {
      const response = await fetch(`${process.env.API}/admin/sliders/${id}`);

      if (!response.ok) {
        throw new Error(`Failed to fetch slider ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      toast.error(`error loaidig slider ${error.message}`);

      throw error;
    }
  }
);

export const fetchSliders = createAsyncThunk(
  "sliders/fetchSliders",

  async () => {
    try {
      const response = await fetch(`${process.env.API}/admin/sliders`);

      console.log("response", response);
      if (!response.ok) {
        throw new Error(`Failed to fetch slider ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.log("eror", error);
      toast.error("error loading sliders ");
      throw error;
    }
  }
);

export const fetchHomeSliders = createAsyncThunk(
  "sliders/fetchSliders",

  async () => {
    try {
      const response = await fetch(`${process.env.API}/sliders`);

      if (!response.ok) {
        throw new Error(`Failed to fetch sliders ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      toast.error(`error loading sliders ${error.message}`);

      throw error;
    }
  }
);

export const createSlider = createAsyncThunk(
  "sliders/createSlider",

  async (sliderData) => {
    try {
      const response = await fetch(`${process.env.API}/admin/sliders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(sliderData),
      });

      if (!response.ok) {
        throw new Error(`Failed  to create slider ${response.status}`);
      }

      const data = await response.json();

      toast.success("slider created successfuuly");

      return data;
    } catch (error) {
      toast.error(`error creating slider ${error.message}`);

      throw error;
    }
  }
);



export default sliderSlice.reducer