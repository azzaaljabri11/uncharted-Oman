import * as yup from "yup"
import { emailRule } from "./emailRules.jsx"


export const forgotPasswordValidation = yup.object(
    {
        email: emailRule
    }
)
