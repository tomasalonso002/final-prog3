import { describe, it, expect } from "vitest";
import { registerSchema } from "../validacion/registerSchema";


describe("Prueba para registerSchema", () => {
    it("Debe fallar si el username esta vacio", ()=>{
        const invalidData = {
            username:"",
            first_name:"Tomas",
            last_name:"Alonso",
            email:"",
            telefono:"123456789",
            password:"Itec123@",
            confirmPassword:"Itec123@"
        }
        const result = registerSchema.safeParse(invalidData)

        expect(result.success).toBe(false)

        if(!result.success){
            expect(result.error.issues[0].message).toBe("El nombre de usuario es obligatorio")
        }
    })

    it("Debe fallar si el username tiene mas de 10 caracteres", ()=>{
        const invalidData = {
            username:"Tomasalonsoarias",
            first_name:"Tomas",
            last_name:"Alonso",
            email:"",
            telefono:"123456789",
            password:"Itec123@",
            confirmPassword:"Itec123@"
        }
        const result = registerSchema.safeParse(invalidData)

        expect(result.success).toBe(false)

        if(!result.success){
            expect(result.error.issues[0].message).toBe("Nombre de usuario muy largo")
        }
    })

    it("Debe fallar si el nombreesta vacio", ()=>{
        const invalidData = {
            username:"tomas02",
            first_name:"",
            last_name:"Alonso",
            email:"",
            telefono:"123456789",
            password:"Itec123@",
            confirmPassword:"Itec123@"
        }
        const result = registerSchema.safeParse(invalidData)

        expect(result.success).toBe(false)

        if(!result.success){
            expect(result.error.issues[0].message).toBe("El nombre es obligatorio")
        }
    })

    it("Debe fallar si el apellido esta vacio", ()=>{
        const invalidData = {
            username:"tomas02",
            first_name:"Tomas",
            last_name:"",
            email:"",
            telefono:"123456789",
            password:"Itec123@",
            confirmPassword:"Itec123@"
        }
        const result = registerSchema.safeParse(invalidData)

        expect(result.success).toBe(false)

        if(!result.success){
            expect(result.error.issues[0].message).toBe("El apellido es obligatorio")
        }
    })

    it("Debe permitir registarme con el email en vacio", ()=>{
        const invalidData = {
            username:"tomas02",
            first_name:"Tomas",
            last_name:"Alonso",
            email:"",
            telefono:"123456789",
            password:"Itec123@",
            confirmPassword:"Itec123@"
        }
        const result = registerSchema.safeParse(invalidData)
        expect(result.success).toBe(true)
    })

    it("Debe fallar si el telefono esta vacio",()=>{
        const invalidData = {
            username:"tomas02",
            first_name:"Tomas",
            last_name:"Alonso",
            email:"tomas@gmail.com",
            telefono:"",
            password:"Itec123@",
            confirmPassword:"Itec123@"
        }
        const result = registerSchema.safeParse(invalidData)
        expect(result.success).toBe(false)
           if(!result.success){
            expect(result.error.issues[0].message).toBe("El telefono es obligatorio")
        }
    })

    it("Debe fallar si el telefono supera los 20 caracteres",()=>{
        const invalidData = {
            username:"tomas02",
            first_name:"Tomas",
            last_name:"Alonso",
            email:"tomas@gmail.com",
            telefono: "1".repeat(21),
            password:"Itec123@",
            confirmPassword:"Itec123@"
        }
        const result = registerSchema.safeParse(invalidData)
        expect(result.success).toBe(false)
        if(!result.success){
            expect(result.error.issues[0].message).toBe("El teléfono es muy largo")
        }
    })

    it("Debe fallar si la contraseña tiene menos de 8 caracteres",()=>{
        const invalidData = {
            username:"tomas02",
            first_name:"Tomas",
            last_name:"Alonso",
            email:"tomas@gmail.com",
            telefono:"123456789",
            password:"Itec1",
            confirmPassword:"Itec13456"
        }
        const result = registerSchema.safeParse(invalidData)
        expect(result.success).toBe(false)

        if(!result.success){
            expect(result.error.issues[0].message).toBe("La contraseña debe tener al menos 8 caracteres")
        }
    })

    it("Debe fallar si las contraseñas no coinciden",()=>{
        const invalidData = {
            username:"tomas02",
            first_name:"Tomas",
            last_name:"Alonso",
            email:"tomas@gmail.com",
            telefono:"123456789",
            password:"Itec123@",
            confirmPassword:"Itec123!-"
        }
        const result = registerSchema.safeParse(invalidData)
        expect(result.success).toBe(false)

        if(!result.success){
            expect(result.error.issues[0].message).toBe("Las contraseñas no coinciden")
        }
    })

    it("Se debe registrar el usuario",()=>{
        const invalidData = {
            username:"tomas02",
            first_name:"Tomas",
            last_name:"Alonso",
            email:"tomas@gmail.com",
            telefono:"123456789",
            password:"Itec123@",
            confirmPassword:"Itec123@"
        }
        const result = registerSchema.safeParse(invalidData)
        expect(result.success).toBe(true)
    })




})