import * as yup from "yup"
import { passwordRule, confirmPasswordRule } from "./passwordRules.jsx"
import { emailRule } from "./emailRules.jsx"
import securityQuestions from "../data/securityQuestions.jsx"


export const registerValidation = yup.object(
    {
        role: yup.string()
            .oneOf(["user", "owner"], "Choose Regular User or Place Owner !")
            .required("Choose a role !"),
        fullName: yup.string()
            .trim()
            .required("Full name can't be empty !")
            .min(3, "Minimum 3 letters !")
            .matches(/^[A-Za-z؀-ۿ ]+$/, "Only letters allowed !")
            .matches(/^\S+(\s+\S+)+$/, "Enter your first and last name !"),
        username: yup.string()
            .trim()   
            .required("Username can't be empty !")
            .min(3, "Minimum 3 characters !")
            .matches(/^[a-zA-Z0-9_]+$/, "No Space in Between, Only letters, numbers and _ allowed !"),
        email: emailRule,
        
        phone: yup.string()
            .matches(/^(\+968)?\s?[79]\d{3}\s?\d{4}$/, { message: "Enter a valid Omani number (starts with 9 or 7) !", excludeEmptyString: true })
            .when("role", {
                is: "owner",
                then: (schema) => schema.required("Phone number is required for Place Owners !"),
                otherwise: (schema) => schema.notRequired()
            }),
        password: passwordRule,
        confirmPassword: confirmPasswordRule,
     
        securityQuestion: yup.string()
            .required("Choose a security question !")
            .oneOf(securityQuestions, "Choose a security question !"),
        securityAnswer: yup.string()
            .trim()
            .required("Answer can't be empty !")
            .min(1, "Answer can't be empty !")
    }
)
