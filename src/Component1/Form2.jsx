import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { updateAddressInfo, setStep } from "../FormSlice";
import "./form.css";

const Form2 = () => {
  const dispatch = useDispatch();
  const { addressInfo } = useSelector((state) => state.form);

  const fields = [
    { name: "street_Address", label: "Street_Address", type: "text" },
    { name: "city", label: "City", type: "text" },
    { name: "state", label: "State", type: "text" },
    { name: "pincode", label: "Pincode", type: "text" },
  ];

  const validationSchema = Yup.object().shape({
    street_Address: Yup.string().required("Required"),
    city: Yup.string().required("Required"),
    state: Yup.string().required("Required"),
    country: Yup.string().required("Required"),
    pincode: Yup.string()
      .matches(/^\d{6}$/, "Must be 6 digits")
      .required("Required"),
  });

  return (
    <Formik
      initialValues={addressInfo}
      validationSchema={validationSchema}
      onSubmit={(values) => {
        dispatch(updateAddressInfo(values));
        dispatch(setStep(3));
      }}
    >
      <Form className="form-container">
        <h2 className="h2">Address Details</h2>
        {fields.map(({ name, label, type }) => (
          <div key={name} className="form-group">
            <label>{label}</label>
            <Field name={name} type={type} className="form-field" />
            <ErrorMessage name={name} component="div" className="error" />
          </div>
        ))}

        <div className="form-group">
          <label>Country</label>
          <Field as="select" name="country" className="form-field">
            <option value="">Select Country</option>
            <option value="India">India</option>
            <option value="USA">USA</option>
            <option value="Canada">Canada</option>
          </Field>
          <ErrorMessage name="country" component="div" className="error" />
        </div>

        <div className="button-group">
          <button
            type="button"
            onClick={() => dispatch(setStep(1))}
            className="form-button"
          >
            Back
          </button>
          <button type="submit" className="form-button">
            Next
          </button>
        </div>
      </Form>
    </Formik>
  );
};

export default Form2;
