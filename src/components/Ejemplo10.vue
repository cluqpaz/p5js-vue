
<script setup lang="ts">
import p5 from 'p5';
import { useP5 } from '../composables/useP5';
import { onMounted } from 'vue';


const { continens } = useP5((p: p5) => {

  const mensaje = ['Con', 'este', 'vaivén', 'finaliza', 'el', 'curso', 'de', 'Apps', 'y', 'Arte', 'Multimedia', '  ', 'Hasta pronto']
  let palabra = 0
  let posPalabra = 0
  let sentido = 1
  let angulo = 0

  p.setup = () => {
    p.createCanvas(800, 600)

  }

  p.draw = () => {
    p.background(0)
    
    p.push()
    p.translate(0,0)
    p.rotate(p.radians(angulo))
    p.fill(255)
    p.textSize(100)
    p.text(mensaje[palabra], posPalabra, p.height/2)
    p.pop()

    posPalabra += 9*sentido

    if (posPalabra > 800-p.int(p.textWidth(mensaje[palabra]))) {  
      palabra++
      posPalabra = 800-p.int(p.textWidth(mensaje[palabra]))
      sentido=-1
    }
    if (posPalabra <0 && palabra<12 ) {  
      palabra++
      posPalabra = 0
      sentido=1
    }

    if (palabra===12) {
      sentido=0
      posPalabra=p.textWidth(mensaje[palabra])

    }

    if (palabra>12) palabra=0
    console.log(palabra)

  }


  p.mousePressed = () => {
    if (p.mouseX < 0 || p.mouseX > p.width || p.mouseY < 0 || p.mouseY > p.height) return;
    palabra++
    if (sentido===1) {sentido=-1} else {sentido=1}
    if (palabra===12) palabra=0
  }

});

onMounted(() => {
  if (continens.value) {
    continens.value.style.boxShadow = '2px 2px 10px rgba(0, 0, 0, 0.15)'
  }
})

</script>

<template>
  <div class="flex justify-center mt-6">
    <div class="w-fit" ref="continens"></div>
  </div>

</template>


<style scoped>

</style>