import * as yup from "yup";

let SignupSchema = yup.object({
  fname: yup.string().required("Full name is required"),
  email: yup.email().required("Email is required !"),
  password: yup
    .string()
    .required("Password is required")
    .min(8, "Password must be at least 8 characters")
    .matches(/[A-Z]/, "Must contain at least one uppercase letter")
    .matches(/[a-z]/,"Must contain at least one lowercase letter")
    .matches(/[0-9]/,"Must contain at least one number")
    .matches(/[@$!%*?&]/, "Must contain at least one special character (@$!%*?&)"),
  cpassword: yup.string().required("Confrim password is required").oneOf([yup.ref("password"),null],"Confrim password is required"),
});


export default SignupSchema;