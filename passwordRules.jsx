import * as yup from "yup"



export const passwordRule = yup.string()
    .required("Password can't be empty !")
    .min(8, "Minimum 8 characters !")
    .test("letters-numbers-special", "Password must contain letters, numbers and special characters !", (value) => {
        if (!value) return true
        return /[A-Za-z]/.test(value) && /[0-9]/.test(value) && /[^A-Za-z0-9]/.test(value)
    })

export const confirmPasswordRule = yup.string()
    .required("Confirm your password !")
    .oneOf([yup.ref("password")], "Passwords do not match !")
