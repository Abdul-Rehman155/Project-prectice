import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { updateAcademicInfo, setStep } from "../FormSlice";
import "./form.css";


const Form3 = () => {
  const dispatch = useDispatch();
  const { academicInfo } = useSelector((state) => state.form);

  const fields = [
    {
      name: "degree",
      label: "Degree",
      type: "select",
      options: ["B.Tech", "MCA", "MBA"],
    },
    {
      name: "university",
      label: "University",
      type: "text",
    },
    {
      name: "passingYear",
      label: "Passing Year",
      type: "number",
    },
    {
      name: "skills",
      label: "Skills",
      type: "text",
    },
    {
      name: "experience",
      label: "Experience",
      type: "number",
    },
  ];

  const validationSchema = Yup.object().shape({
    degree: Yup.string().required("Required"),
    university: Yup.string().required("Required"),
    passingYear: Yup.number()
      .typeError("Must be a number")
      .max(new Date().getFullYear(), "Invalid year")
      .required("Required"),
    skills: Yup.string().required("At least 1 skill required"),
    experience: Yup.number().typeError("Must be a number"),
  });

  return (
    <Formik
      initialValues={academicInfo}
      validationSchema={validationSchema}
      onSubmit={(values) => {
        dispatch(updateAcademicInfo(values));
        dispatch(setStep(4));
      }}
    >
      <Form className="form-container">
        <h2 className="h2">Academic & Professional Info</h2>
        {fields.map(({ name, label, type, options }) => (
          <div key={name} className="form-group">
            <label>{label}</label>
            {type === "select" ? (
              <Field as="select" name={name} className="form-field">
                <option value="">Select</option>
                {options.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </Field>
            ) : (
              <Field name={name} type={type} className="form-field" />
            )}
            <ErrorMessage name={name} component="div" className="error" />
          </div>
        ))}

        <div className="button-group">
          <button type="button" onClick={() => dispatch(setStep(2))} className="form-button">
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

export default Form3;
