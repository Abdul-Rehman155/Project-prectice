import { useSelector, useDispatch } from "react-redux";
import { setStep } from "/src/FormSlice";
import "./form.css";

const Review = () => {
  const dispatch = useDispatch();
  const { personalInfo, addressInfo, academicInfo } = useSelector(
    (state) => state.form
  );

  const handleSubmit = () => {
    const finalData = {
      ...personalInfo,
      ...addressInfo,
      ...academicInfo,
    };

    console.log("Submitted Data:", finalData);
    alert("Form submitted successfully!");

    dispatch(resetform());
    dispatch(setStep(1)); 
  };

  return (
    <div>
      <h2 className="h2">Review Your Information</h2>

      <h3>Personal Info</h3>
      <p><strong>First Name:</strong> {personalInfo.firstName}</p>
      <p><strong>Last Name:</strong> {personalInfo.lastName}</p>
      <p><strong>Email:</strong> {personalInfo.email}</p>
      <p><strong>Phone:</strong> {personalInfo.phone}</p>
      <p><strong>DOB:</strong> {personalInfo.dob}</p>
      <p><strong>Gender:</strong> {personalInfo.gender}</p>

      <h3>Address Info</h3>
      <p><strong>Street:</strong> {addressInfo.street}</p>
      <p><strong>City:</strong> {addressInfo.city}</p>
      <p><strong>State:</strong> {addressInfo.state}</p>
      <p><strong>Country:</strong> {addressInfo.country}</p>
      <p><strong>Pincode:</strong> {addressInfo.pincode}</p>

      <h3>Academic Info</h3>
      <p><strong>Degree:</strong> {academicInfo.degree}</p>
      <p><strong>University:</strong> {academicInfo.university}</p>
      <p><strong>Passing Year:</strong> {academicInfo.passingYear}</p>
      <p><strong>Skills:</strong> {academicInfo.skills}</p>
      <p><strong>Experience:</strong> {academicInfo.experience}</p>

      <button onClick={() => dispatch(setStep(3))}>Back</button>
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
};

export default Review;
