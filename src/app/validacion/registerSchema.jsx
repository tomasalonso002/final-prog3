import z from  "zod"

export const registerSchema = z.object({
    username: z.string().min(1, 'El nombre de usuario es obligatorio').max(10,"Nombre de usuario muy largo"),
    first_name:z.string().min(1, 'El nombre es obligatorio'),
    last_name:z.string().min(1, 'El apellido es obligatorio'),
    email: z.email("Ingresá un email válido").or(z.literal("")),
    telefono:z.string().min(1,'El telefono es obligatorio').max(20, "El teléfono es muy largo"),
    password: z.string().min(8, "La contraseña debe tener al menos 8 caracteres"),
    confirmPassword: z
      .string()
      .min(1, "Debes confirmar tu contraseña"),    
}).refine((data) => data.password === data.confirmPassword, {
    message: "Las contraseñas no coinciden",
    path: ["confirmPassword"], // Asocia el error directo a errors.confirmPassword
  });