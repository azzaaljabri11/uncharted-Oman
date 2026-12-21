import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Link, useNavigate } from "react-router-dom"
import { Formik, Form, Field, ErrorMessage } from "formik"
import { FiMail, FiLock } from "react-icons/fi"
import AuthLayout from "../../components/AuthLayout.jsx"
import { loginThunk, clearMessage } from "../../features/userSlice.jsx"
import { loginValidation } from "../../validations/loginValidation.jsx"
import homeAfterLogin from "./homeAfterLogin.jsx"
import "./Login.css"

export default function Login() {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const { currentUser, message, isError, isLoading } = useSelector((state) => state.user)

    useEffect(() => {
        dispatch(clearMessage())
    }, [dispatch])

   
    useEffect(() => {
        if (currentUser?.role) {
            navigate(homeAfterLogin[currentUser.role])
        }
    }, [currentUser, navigate])

    const initialValues = { email: "", password: "" }

    const handleSubmit = (values) => {
        dispatch(loginThunk(values))
    }

    return (
        <AuthLayout>
            <h1>Welcome back</h1>
            <p className="auth-sub">Sign in to continue exploring your Oman.</p>

            {message && isError && <div className="alert alert-danger py-2">{message}</div>}

            <Formik initialValues={initialValues} validationSchema={loginValidation} onSubmit={handleSubmit}>
                <Form>
                    <div className="mb-3">
                        <label className="form-label">Email or username</label>
                        <div className="input-icon">
                            <Field name="email" type="text" className="form-control" placeholder="you@example.com" />
                            <FiMail />
                        </div>
                        <ErrorMessage name="email" component="p" className="error" />
                    </div>

                    <div className="mb-2">
                        <label className="form-label">Password</label>
                        <div className="input-icon">
                            <Field name="password" type="password" className="form-control" placeholder="••••••••••" />
                            <FiLock />
                        </div>
                        <ErrorMessage name="password" component="p" className="error" />
                    </div>

                    <div className="text-end mb-3">
                        <Link to="/reset-password" className="forgot-link">Forgot password?</Link>
                    </div>

                    <button type="submit" className="btn-main" disabled={isLoading}>
                        {isLoading ? "Signing in..." : "Sign in"}
                    </button>
                </Form>
            </Formik>

            <p className="switch-text">Don't have an account? <Link to="/register">Create account</Link></p>
        </AuthLayout>
    )
}
