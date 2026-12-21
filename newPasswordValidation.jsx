import * as yup from "yup"
import { passwordRule, confirmPasswordRule } from "./passwordRules.jsx"

export const newPasswordValidation = yup.object(
    {
        securityAnswer: yup.string().trim().required("Answer can't be empty !"),
        password: passwordRule,
        confirmPassword: confirmPasswordRule
    }
)
