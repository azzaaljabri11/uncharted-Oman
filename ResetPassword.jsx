import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Formik, Form, Field, ErrorMessage } from "formik"
import { FiMail, FiArrowLeft } from "react-icons/fi"
import axios from "axios"
import AuthLayout from "../../components/AuthLayout.jsx"
import { forgotPasswordValidation } from "../../validations/forgotPasswordValidation.jsx"
import "./Login.css"


export default function ResetPassword() {
    const navigate = useNavigate()
    const [error, setError] = useState("")
    const [isLoading, setIsLoading] = useState(false)

    const handleSubmit = async (values) => {
        setError("")
        setIsLoading(true)
        try {
            const myResult = await axios.post("http://localhost:5000/getSecurityQuestion", values)
          
            navigate("/reset-password/new", {
                state: { email: values.email, securityQuestion: myResult.data.securityQuestion }
            })
        } catch (err) {
            setError(err.response?.data?.message || "Server not running !")
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <AuthLayout>
            <h1>Reset your password</h1>
            <p className="auth-sub">Enter your email and answer your security question.</p>

            {error && <div className="alert alert-danger py-2">{error}</div>}

            <Formik initialValues={{ email: "" }} validationSchema={forgotPasswordValidation} onSubmit={handleSubmit}>
                <Form>
                    <div className="mb-3">
                        <label className="form-label">Email address</label>
                        <div className="input-icon">
                            <Field name="email" type="email" className="form-control" placeholder="you@example.com" />
                            <FiMail />
                        </div>
                        <ErrorMessage name="email" component="p" className="error" />
                    </div>

                    <button type="submit" className="btn-main" disabled={isLoading}>
                        {isLoading ? "Please wait..." : "Continue"}
                    </button>
                </Form>
            </Formik>

            <p className="switch-text"><Link to="/login"><FiArrowLeft /> Back to sign in</Link></p>
        </AuthLayout>
    )
}
