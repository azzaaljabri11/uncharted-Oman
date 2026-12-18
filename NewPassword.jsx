import { useState } from "react"
import { Navigate, useLocation, useNavigate } from "react-router-dom"
import { Formik, Form, Field, ErrorMessage } from "formik"
import { FiLock } from "react-icons/fi"
import axios from "axios"
import AuthLayout from "../../components/AuthLayout.jsx"
import { newPasswordValidation } from "../../validations/newPasswordValidation.jsx"
import "./Login.css"


export default function NewPassword() {
    const navigate = useNavigate()
    const location = useLocation()
    const email = location.state?.email                      
    const securityQuestion = location.state?.securityQuestion 
    const [error, setError] = useState("")
    const [isLoading, setIsLoading] = useState(false)

  
    if (!email) {
        return <Navigate to="/reset-password" replace />
    }

    const handleSubmit = async (values) => {
        setError("")
        setIsLoading(true)
        try {
            await axios.put("http://localhost:5000/resetPassword", {
                email: email,
                securityAnswer: values.securityAnswer,
                password: values.password
            })
            navigate("/reset-password/done")
        } catch (err) {
            setError(err.response?.data?.message || "Server not running !")
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <AuthLayout>
            <h1>Choose a new password</h1>
            <p className="auth-sub">Answer your security question, then choose a new password.</p>

            {error && <div className="alert alert-danger py-2">{error}</div>}

            <Formik initialValues={{ securityAnswer: "", password: "", confirmPassword: "" }} validationSchema={newPasswordValidation} onSubmit={handleSubmit}>
                <Form>
                    <div className="mb-3">
                        <label className="form-label">{securityQuestion}</label>
                        <Field name="securityAnswer" type="text" className="form-control" placeholder="Your answer" />
                        <ErrorMessage name="securityAnswer" component="p" className="error" />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">New password</label>
                        <div className="input-icon">
                            <Field name="password" type="password" className="form-control" placeholder="••••••••••" />
                            <FiLock />
                        </div>
                        <ErrorMessage name="password" component="p" className="error" />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Confirm new password</label>
                        <div className="input-icon">
                            <Field name="confirmPassword" type="password" className="form-control" placeholder="••••••••••" />
                            <FiLock />
                        </div>
                        <ErrorMessage name="confirmPassword" component="p" className="error" />
                    </div>

                    <button type="submit" className="btn-main" disabled={isLoading}>
                        {isLoading ? "Please wait..." : "Reset password"}
                    </button>
                </Form>
            </Formik>
        </AuthLayout>
    )
}
