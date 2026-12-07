import p5 from "p5"
import { onMounted, onUnmounted, ref } from "vue"

export const useP5 = (sketchFn: (p: p5)=> void) => {

    const continens = ref<HTMLDivElement | null>() //el HTML que meteremos en la página

    let instans : p5 | null = null // instancia P5js, que puede tener todas las funciones de P5js

    onMounted(()=>{
        if (continens.value) { // cuando exista el contenido HTML, 
            instans = new p5(sketchFn, continens.value) // se crea la instancia de P5 con la función y el HTML
        }
    })

    onUnmounted(()=>{
        instans?.remove() // al salir, si hay instancia, borrarla para que deje de existir al cambiar de página.
    })

    return {
        continens
    }
}