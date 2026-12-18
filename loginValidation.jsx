import * as yup from "yup"
import { getEmailError } from "./emailRules.jsx"

const usernameFormat = /^[a-zA-Z0-9_]{3,}$/

export const loginValidation = yup.object(
    {
        
        email: yup.string()
            .trim()
            .required("Email or username can't be empty !")
            .test("email-or-username", "", function (value) {
                if (!value) return true

             
                if (usernameFormat.test(value)) return true

                const error = getEmailError(value)
                return error ? this.createError({ message: error }) : true
            }),
        password: yup.string().required("Password can't be empty !")
    }
)
