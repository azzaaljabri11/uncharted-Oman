import * as yup from "yup"
import { passwordRule, confirmPasswordRule } from "./passwordRules.jsx"


export const changePasswordValidation = yup.object(
    {
        oldPassword: yup.string().required("Current password can't be empty !"),
        password: passwordRule.notOneOf([yup.ref("oldPassword")], "New password must be different from the current password !"),
        confirmPassword: confirmPasswordRule
    }
)
