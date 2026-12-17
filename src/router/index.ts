import { createRouter, createWebHashHistory } from "vue-router";
import Dashboard from "../components/Dashboard.vue";
import Ejemplo1 from "../components/Ejemplo1.vue";
import Ejemplo2 from "../components/Ejemplo2.vue";
import PlantillaBase from "../components/PlantillaBase.vue";
import Ejemplo3 from "../components/Ejemplo3.vue";
import Ejemplo4 from "../components/Ejemplo4.vue";
import Ejemplo5 from "../components/Ejemplo5.vue";
import Ejemplo6 from "../components/Ejemplo6.vue";
import Ejemplo7 from "../components/Ejemplo7.vue";
import Ejemplo8 from "../components/Ejemplo8.vue";
import Ejemplo9 from "../components/Ejemplo9.vue";
import Ejemplo10 from "../components/Ejemplo10.vue";
import Ejemplo11 from "../components/Ejemplo11.vue";

export const links = [
    { name: 'Plantilla base', to: "plantilla", component: PlantillaBase},
    { name: 'Ejemplo1', to: "ejemplo-1", component: Ejemplo1},
    { name: 'Ejemplo2', to: "ejemplo-2", component: Ejemplo2},
    { name: 'Ejemplo3', to: "ejemplo-3", component: Ejemplo3},
    { name: 'Ejemplo4', to: "ejemplo-4", component: Ejemplo4},
    { name: 'Ejemplo5', to: "ejemplo-5", component: Ejemplo5},
    { name: 'Ejemplo6', to: "ejemplo-6", component: Ejemplo6},
    { name: 'Ejemplo7', to: "ejemplo-7", component: Ejemplo7},
    { name: 'Ejemplo8', to: "ejemplo-8", component: Ejemplo8},
    { name: 'Ejemplo9', to: "ejemplo-9", component: Ejemplo9},
    { name: 'Ejemplo10', to: "ejemplo-10", component: Ejemplo10},
    { name: 'Ejemplo11', to: "ejemplo-11", component: Ejemplo11}
]

export const router = createRouter({
    history: createWebHashHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'home',
            component: Dashboard,
            children: [
                ...links.map( route => ({
                    path:`${route.to}`, 
                    name:`${route.name}`,
                    component: route.component
                }))
            ]
        }
    ]
})