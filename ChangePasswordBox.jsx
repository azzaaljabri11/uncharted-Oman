import { useState } from "react"
import { useSelector } from "react-redux"
import { Formik, Form, Field, ErrorMessage } from "formik"
import { Card, CardBody } from "reactstrap"
import { FiLock } from "react-icons/fi"
import axios from "axios"
import { changePasswordValidation } from "../validations/changePasswordValidation.jsx"
import "./ChangePasswordBox.css"


export default function ChangePasswordBox() {
    const currentUser = useSelector((state) => state.user.currentUser)
    const [error, setError] = useState("")
    const [success, setSuccess] = useState("")
    const [isLoading, setIsLoading] = useState(false)

    const handleSubmit = async (values, { resetForm }) => {
        setError("")
        setSuccess("")
        setIsLoading(true)
        try {
            const myResult = await axios.put("http://localhost:5000/changePassword",
                {
                    oldPassword: values.oldPassword,
                    password: values.password
                },
                {
                    
                    headers: { useremail: currentUser.email }
                }
            )
            setSuccess(myResult.data.message)
            resetForm()
        } catch (err) {
            setError(err.response?.data?.message || "Server not running !")
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <Card className="change-password-box">
            <CardBody>
                <h2 className="box-title">Change password</h2>
                <p className="box-sub">Type your current password, then choose a new one.</p>

                {error && <div className="alert alert-danger py-2">{error}</div>}
                {success && <div className="alert alert-success py-2">{success}</div>}

                <Formik initialValues={{ oldPassword: "", password: "", confirmPassword: "" }} validationSchema={changePasswordValidation} onSubmit={handleSubmit}>
                    <Form>
                        <div className="mb-3">
                            <label className="form-label">Current password</label>
                            <div className="input-icon">
                                <Field name="oldPassword" type="password" className="form-control" placeholder="••••••••••" />
                                <FiLock />
                            </div>
                            <ErrorMessage name="oldPassword" component="p" className="error" />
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
                            {isLoading ? "Please wait..." : "Change password"}
                        </button>
                    </Form>
                </Formik>
            </CardBody>
        </Card>
    )
}