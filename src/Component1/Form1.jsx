import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { updatePersonalInfo, setStep } from "../FormSlice";
import "./form.css";

const Form1 = () => {
  const dispatch = useDispatch();
  const { personalInfo } = useSelector((state) => state.form);

  const fields = [
    { name: "firstName", label: "First Name", type: "text" },
    { name: "lastName", label: "Last Name", type: "text" },
    { name: "email", label: "Email", type: "email" },
    { name: "phone", label: "Phone", type: "text" },
    { name: "dob", label: "DOB", type: "date" },
  ];

  const validationSchema = Yup.object().shape({
    firstName: Yup.string().min(2, "Min 2 characters").required("Required"),
    lastName: Yup.string().required("Required"),
    email: Yup.string().email("Invalid email").required("Required"),
    phone: Yup.string()
      .matches(/^[0-9]{10}$/, "Must be 10 digits")
      .required("Required"),
    dob: Yup.date().max(new Date(), "DOB must be in past").required("Required"),
    gender: Yup.string().required("Required"),
  });

  return (
    <>
      <Formik
        initialValues={personalInfo}
        validationSchema={validationSchema}
        onSubmit={(values) => {
          dispatch(updatePersonalInfo(values));
          dispatch(setStep(2));
        }}
      > 
        <Form className="form-container">
          <h2 className="h2">Personal Information</h2>
          {fields.map(({ name, label, type }) => (
            <div key={name} className="form-group">
              <label>{label}</label>
              <Field name={name} type={type} className="form-field" />
              <ErrorMessage name={name} component="div" className="error" />
            </div>
          ))}

          <div className="form-group">
            <label>Gender</label>
            <div className="gender-options">
              {["Male", "Female", "Other"].map((value) => (
                <label key={value}>
                  <Field
                    type="radio"
                    name="gender"
                    value={value}
                    className="gender-radio"
                  />
                  {value}
                </label>
              ))}
            </div>
            <ErrorMessage name="gender" component="div" className="error" />
          </div>

          <button type="submit" className="form-button">
            Next
          </button>
        </Form>
      </Formik>
    </>
  );
};

export default Form1;
