import * as yup from "yup"



export const getEmailError = (value) => {
    const email = (value || "").trim()

    if (email.includes(" ")) return "Email can't contain spaces !"
    if (!email.includes("@")) return "Email must contain @ !"
    if (email.split("@").length > 2) return "Email can only contain one @ !"

    const [name, domain] = email.split("@")
    if (!name) return "Enter your email before @ !"
    if (!/^[a-zA-Z0-9._%+-]+$/.test(name)) return "Email name can only have letters, numbers and . _ - !"
    if (!domain) return "Enter the domain after @ (like gmail.com) !"
    if (!domain.includes(".")) return "Email must end with .com, .om or similar !"
    if (domain.startsWith(".")) return "Enter the domain after @ (like gmail.com) !"
    if (!/\.[a-zA-Z]{2,}$/.test(domain)) return "Email must end with .com, .om or similar !"
    if (!/^[a-zA-Z0-9.-]+$/.test(domain)) return "Email domain is not valid !"

    return null   
}

export const emailRule = yup.string()
    .trim()
    .required("Email can't be empty !")
    .test("email-format", "", function (value) {
        if (!value) return true
        const error = getEmailError(value)
        return error ? this.createError({ message: error }) : true
    })
