
import { describe, test, expect } from "vitest"
import { registerValidation } from "../validations/registerValidation.jsx"

const goodUser = {
    role: "user",
    fullName: "Salim Al Harthi",
    username: "salim_h",
    email: "salim@example.com",
    phone: "",
    password: "Muscat@2026",
    confirmPassword: "Muscat@2026",
    securityQuestion: "What is the name of your first school?",
    securityAnswer: "Al Noor School"
}

const check = async (data) => {
    try {
        await registerValidation.validate(data, { abortEarly: false })
        return true
    } catch (err) {
        return err.errors
    }
}

describe("registerValidation", () => {

    test("accepts a correct Regular User without phone", async () => {
        expect(await check(goodUser)).toBe(true)
    })

    test("accepts a correct Place Owner with phone", async () => {
        expect(await check({ ...goodUser, role: "owner", phone: "+968 9876 5432" })).toBe(true)
    })

    test("Place Owner must enter a phone number", async () => {
        expect(await check({ ...goodUser, role: "owner", phone: "" })).toContain("Phone number is required for Place Owners !")
    })

    test("rejects a wrong phone number", async () => {
        expect(await check({ ...goodUser, phone: "12345" })).toContain("Enter a valid Omani number (starts with 9 or 7) !")
    })

    test("accepts a phone number that starts with 7", async () => {
        expect(await check({ ...goodUser, phone: "71234567" })).toBe(true)
    })

    test("rejects a phone number that starts with 2", async () => {
        expect(await check({ ...goodUser, phone: "24123456" })).toContain("Enter a valid Omani number (starts with 9 or 7) !")
    })

    test("rejects an empty name", async () => {
        expect(await check({ ...goodUser, fullName: "" })).toContain("Full name can't be empty !")
    })

    test("rejects a name with numbers", async () => {
        expect(await check({ ...goodUser, fullName: "Salim123" })).toContain("Only letters allowed !")
    })

    test("rejects a name with only one word", async () => {
        expect(await check({ ...goodUser, fullName: "Salim" })).toContain("Enter your first and last name !")
    })

    test("accepts a username with numbers", async () => {
        expect(await check({ ...goodUser, username: "salim99" })).toBe(true)
    })

    test("accepts a username with a space typed by mistake at the end", async () => {
        expect(await check({ ...goodUser, username: "wafff_A " })).toBe(true)
    })

    test("rejects a username with spaces", async () => {
        expect(await check({ ...goodUser, username: "salim h" })).toContain("No Space in Between, Only letters, numbers and _ allowed !")
    })

    test("rejects an email without @", async () => {
        expect(await check({ ...goodUser, email: "salim.example.com" })).toContain("Email must contain @ !")
    })

    test("rejects an email without .com (or similar)", async () => {
        expect(await check({ ...goodUser, email: "salim@example" })).toContain("Email must end with .com, .om or similar !")
    })

    test("rejects an email with nothing before @", async () => {
        expect(await check({ ...goodUser, email: "@example.com" })).toContain("Enter your name before @ !")
    })

    test("rejects an email with nothing after @", async () => {
        expect(await check({ ...goodUser, email: "salim@" })).toContain("Enter the domain after @ (like gmail.com) !")
    })

    test("rejects an email with spaces", async () => {
        expect(await check({ ...goodUser, email: "salim al@example.com" })).toContain("Email can't contain spaces !")
    })

    test("rejects a short password", async () => {
        expect(await check({ ...goodUser, password: "abc1", confirmPassword: "abc1" })).toContain("Minimum 8 characters !")
    })

    test("rejects a password without letters, numbers and special characters", async () => {
        const message = "Password must contain letters, numbers and special characters !"
        expect(await check({ ...goodUser, password: "12345678", confirmPassword: "12345678" })).toContain(message)
        expect(await check({ ...goodUser, password: "Muscatttt", confirmPassword: "Muscatttt" })).toContain(message)
        expect(await check({ ...goodUser, password: "Muscat2026", confirmPassword: "Muscat2026" })).toContain(message)
    })

    test("rejects passwords that do not match", async () => {
        expect(await check({ ...goodUser, confirmPassword: "Other@2026" })).toContain("Passwords do not match !")
    })

    test("rejects an empty security answer", async () => {
        expect(await check({ ...goodUser, securityAnswer: "" })).toContain("Answer can't be empty !")
    })

    test("does not allow signing up as admin", async () => {
        expect(await check({ ...goodUser, role: "admin" })).toContain("Choose Regular User or Place Owner !")
    })

    test("does not allow signing up as region manager", async () => {
        expect(await check({ ...goodUser, role: "regionManager" })).toContain("Choose Regular User or Place Owner !")
    })
})
