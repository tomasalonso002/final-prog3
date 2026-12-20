import { describe, it, expect } from "vitest";
import { productoSchema } from "../validacion/productoSchema";

describe("Prueba para productoSchema", () => {
    it("Debe fallar si el nombre esta vacio", () => {
        const invalidData = {
            nombre: "",
            descripcion_corta: "Pasa",
            descripcion_larga: "a".repeat(31),
            precio_lista: 3000,
            imagen_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOy-OPbGAolK4bdejo3zYHNZ5JL0iKoNWQy23HqEVMy_4yzESdFOzcnwk&s=10",
            marca: 1,
            categoria: 1
        };

        const result = productoSchema.safeParse(invalidData);

        expect(result.success).toBe(false);

        if (!result.success) {
            expect(result.error.issues[0].message).toBe("El nombre del producto es obligatorio");
        }
    });

    it("Debe fallar si la descripcion corta supera los 45 caracteres", () => {
        const invalidData = {
            nombre: "Ryzen 5 5600",
            descripcion_corta: "a".repeat(46),
            descripcion_larga: "a".repeat(31),
            precio_lista: 3000,
            imagen_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOy-OPbGAolK4bdejo3zYHNZ5JL0iKoNWQy23HqEVMy_4yzESdFOzcnwk&s=10",
            marca: 1,
            categoria: 1
        };

        const result = productoSchema.safeParse(invalidData);

        expect(result.success).toBe(false);

        if (!result.success) {
            expect(result.error.issues[0].message).toBe("La descripcion es demaciado larga");
        }
    });

    it("Debe fallar la descripcion corta esta vacia",()=>{
        const invalidData = {
            nombre: "Ryzen 5 5600",
            descripcion_corta: "",
            descripcion_larga: "a".repeat(31),
            precio_lista: 3000,
            imagen_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOy-OPbGAolK4bdejo3zYHNZ5JL0iKoNWQy23HqEVMy_4yzESdFOzcnwk&s=10",
            marca: 1,
            categoria: 1
        };

        const result = productoSchema.safeParse(invalidData);
        expect(result.success).toBe(false)

        if(!result.success){
            expect(result.error.issues[0].message).toBe("La descripcion es obligatoria")
        }
    })

    it("Debe fallar si la descripcion larga tiene menos de 30 caracteres", ()=>{
        const invalidData = {
            nombre: "Ryzen 5 5600",
            descripcion_corta: "Procesador de alta velocidad",
            descripcion_larga: "a".repeat(29),
            precio_lista: 3000,
            imagen_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOy-OPbGAolK4bdejo3zYHNZ5JL0iKoNWQy23HqEVMy_4yzESdFOzcnwk&s=10",
            marca: 1,
            categoria: 1
        };
        
        const result = productoSchema.safeParse(invalidData);
        expect(result.success).toBe(false)

        if(!result.success){
            expect(result.error.issues[0].message).toBe("La descripcion debe ser mas detallada")
        }

    })

    it("Debe fallar la marca esta vacia", ()=>{
        const invalidData = {
            nombre: "Ryzen 5 5600",
            descripcion_corta: "Procesador de alta velocidad",
            descripcion_larga: "a".repeat(31),
            precio_lista: 3000,
            imagen_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOy-OPbGAolK4bdejo3zYHNZ5JL0iKoNWQy23HqEVMy_4yzESdFOzcnwk&s=10",
            marca: "",
            categoria: 1
        };
        
        const result = productoSchema.safeParse(invalidData);
        expect(result.success).toBe(false)

        if(!result.success){
            expect(result.error.issues[0].message).toBe("Seleccioná una marca válida")
        }

    })

    it("Debe fallar la categoria esta vacia", ()=>{
        const invalidData = {
            nombre: "Ryzen 5 5600",
            descripcion_corta: "Procesador de alta velocidad",
            descripcion_larga: "a".repeat(31),
            precio_lista: 3000,
            imagen_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOy-OPbGAolK4bdejo3zYHNZ5JL0iKoNWQy23HqEVMy_4yzESdFOzcnwk&s=10",
            marca: 1,
            categoria: "",
        };
        
        const result = productoSchema.safeParse(invalidData);
        expect(result.success).toBe(false)

        if(!result.success){
            expect(result.error.issues[0].message).toBe("Seleccioná una categoría válida")
        }

    })

    it("Debe permitir cargar un producto", ()=>{
        const invalidData = {
            nombre: "Ryzen 5 5600",
            descripcion_corta: "Procesador de alta velocidad",
            descripcion_larga: "a".repeat(31),
            precio_lista: 3000,
            imagen_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOy-OPbGAolK4bdejo3zYHNZ5JL0iKoNWQy23HqEVMy_4yzESdFOzcnwk&s=10",
            marca: 1,
            categoria: 1,
        };
        
        const result = productoSchema.safeParse(invalidData);
        expect(result.success).toBe(true)
    })

});
