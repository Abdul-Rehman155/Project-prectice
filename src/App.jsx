import React from "react";
import { useSelector } from "react-redux";
import Form1 from "./Component1/Form1";
import Form2 from "./Component1/Form2";
import Form3 from "./Component1/Form3";
import Review from "./Component1/Review";
import ProgressBar from 'react-bootstrap/ProgressBar';

export default function App() {
  const currentStep = useSelector((state) => state.form.currentStep);
const step=currentStep/4*100;
  return (
    <div className="container">
      <h2 style={{textAlign:'center'}}>Step {currentStep} of 4</h2>
      <ProgressBar animated now={step} />
      <div
        className="progress-bar"
        style={{ width: `${(currentStep / 4) * 100}%` }}
      ></div>
      {currentStep === 1 && <Form1 />}
      {currentStep === 2 && <Form2 />}
      {currentStep === 3 && <Form3 />}
      {currentStep === 4 && <Review />}
    </div>
  );
}
