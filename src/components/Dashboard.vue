<script setup lang="ts">
import { ref } from 'vue';
import { links } from '../router';

const esVisible = ref('hidden')
const hacerVisible = () => {
 if (esVisible.value==='hidden') {esVisible.value='flex fixed z-10'}
 else {esVisible.value='hidden'} 
}
</script>

<template>

    <nav class="bg-white border border-b border-gray-200 fixed z-30 w-full">
        <div class="px-5 py-2">

            <div class="flex items-center justify-between">
                <span class="text-xl font-bold flex items-center cursor-pointer lg:cursor-default" @click="hacerVisible">
                    P5js
                </span>

                <div class="bg-blue-500 text-white rounded-full w-10 h-10 flex items-center justify-center">
                    FC
                </div>
            </div>

            

        </div>
    </nav>

    <aside :class="`${esVisible} lg:fixed lg:flex flex-col h-auto lg:h-full w-56 top-0 left-0 pt-14 shrink-0 transition-all`">
        <div class="flex flex-1 flex-col min-h-0 border border-gray-200 bg-white pt-5 pb-4 overflow-y-auto px-1">
            <ul class="space-y-2 pb-2 pl-4">
                <li v-for="link in links" :key="link.to">
                    <RouterLink 
                        :to="`${link.to}`" 
                        class="hover:underline [&.router-link-exact-active]:hover:no-underline" 
                        active-class="font-bold text-blue-600 ml-4 transition-all"
                    >
                    {{ link.name }}
                    </RouterLink>
                </li>
            </ul>
        </div>
    </aside>

    <div class="pt-14 min-h-[calc(100vh-50px)] w-full lg:w-[calc(100%-14rem)] bg-gray-200 relative overflow-y-auto lg:ml-56">
        <RouterView />
    </div>

</template>

<style>

</style>