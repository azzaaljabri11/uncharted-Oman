import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Link, useNavigate } from "react-router-dom"
import { Formik, Form, Field, ErrorMessage } from "formik"
import AuthLayout from "../../components/AuthLayout.jsx"
import { registerThunk, clearMessage } from "../../features/userSlice.jsx"
import { registerValidation } from "../../validations/registerValidation.jsx"
import homeAfterLogin from "./homeAfterLogin.jsx"
import securityQuestions from "../../data/securityQuestions.jsx"
import "./Register.css"


export default function Register() {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const { currentUser, message, isError, isLoading } = useSelector((state) => state.user)
   
    const [sent, setSent] = useState({ username: "", email: "" })

    useEffect(() => {
        dispatch(clearMessage())
    }, [dispatch])

   
    useEffect(() => {
        if (currentUser?.role) {
            navigate(homeAfterLogin[currentUser.role])
        }
    }, [currentUser, navigate])

    const initialValues = {
        role: "user",
        fullName: "",
        username: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
        securityQuestion: "",
        securityAnswer: ""
    }

    const handleSubmit = (values) => {
        const { confirmPassword, ...newUser } = values  
       
        newUser.username = newUser.username.trim()
        newUser.email = newUser.email.trim()
        setSent({ username: values.username, email: values.email })
        dispatch(registerThunk(newUser))
    }

    
    const usernameTaken = isError && message === "Username already taken !"
    const emailTaken = isError && message === "Email already registered !"

    const field = (name, label, type = "text", placeholder = "", serverError = "") => (
        <div className="mb-3">
            <label className="form-label">{label}</label>
            <Field name={name} type={type} className="form-control" placeholder={placeholder} />
            <ErrorMessage name={name} component="p" className="error" />
            {serverError && <p className="error">{serverError}</p>}
        </div>
    )

    return (
        <AuthLayout>
            <Formik initialValues={initialValues} validationSchema={registerValidation} onSubmit={handleSubmit}>
                {({ values, setFieldValue }) => (
                    <Form>
                        <h1>Create your account</h1>
                        <p className="auth-sub">
                            {values.role === "owner"
                                ? "Share your place with visitors from around the world."
                                : "Save places and share your reviews."}
                        </p>

                       
                        {message && isError && !usernameTaken && !emailTaken && <div className="alert alert-danger py-2">{message}</div>}

                     
                        <div className="role-tabs">
                            <button type="button" className={values.role === "user" ? "role-tab active" : "role-tab"}
                                onClick={() => setFieldValue("role", "user")}>Regular User</button>
                            <button type="button" className={values.role === "owner" ? "role-tab active" : "role-tab"}
                                onClick={() => setFieldValue("role", "owner")}>Place Owner</button>
                        </div>

                        {field("fullName", "Full name", "text", "Salim Al Harthi")}
                        
                        {field("username", "Username", "text", "salim_h",
                            usernameTaken && values.username === sent.username ? message : "")}
                        {field("email", "Email", "email", "salim@example.com",
                            emailTaken && values.email === sent.email ? message : "")}
                        {field("phone", values.role === "owner" ? "Phone number (required)" : "Phone number (optional)", "tel", "+968 9876 5432")}
                        {field("password", "Password", "password", "••••••••")}
                        {field("confirmPassword", "Confirm password", "password", "••••••••")}

                       
                        <div className="mb-3">
                            <label className="form-label">Security question</label>
                            <Field name="securityQuestion" as="select" className="form-select">
                                <option value="">Choose a question...</option>
                                {securityQuestions.map((q) => (
                                    <option key={q} value={q}>{q}</option>
                                ))}
                            </Field>
                            <ErrorMessage name="securityQuestion" component="p" className="error" />
                        </div>
                        {field("securityAnswer", "Your answer", "text", "Write your answer")}

                        <button type="submit" className="btn-main" disabled={isLoading}>
                            {isLoading ? "Creating account..." : "Create account"}
                        </button>
                    </Form>
                )}
            </Formik>

            <p className="switch-text">Already have an account? <Link to="/login">Sign in</Link></p>
        </AuthLayout>
    )
}
