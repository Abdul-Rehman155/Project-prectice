import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  personalInfo: {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    dob: "",
    gender: "",
  },
  addressInfo: {
    street: "",
    city: "",
    state: "",
    country: "",
    pincode: "",
  },
  academicInfo: {
    degree: "",
    university: "",
    passingYear: "",
    skills: [],
    experience: "",
  },
  currentStep: 1,
};

const formSlice = createSlice({
  name: "form",
  initialState,
  reducers: {
    updatePersonalInfo: (state, action) => {
      state.personalInfo = action.payload;
    },
    updateAddressInfo: (state, action) => {
      state.addressInfo = action.payload;
    },
    updateAcademicInfo: (state, action) => {
      state.academicInfo = action.payload;
    },
    setStep: (state, action) => {
      state.currentStep = action.payload;
    },
    resetForm: () => initialState,
  },
});

export const {
  updatePersonalInfo,
  updateAddressInfo,
  updateAcademicInfo,
  setStep,
  resetForm,
} = formSlice.actions;

export default formSlice.reducer;
