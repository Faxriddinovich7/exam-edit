import { createRouter, createWebHistory } from "vue-router";
import Home from "../components/Home.vue";
import Faq from "../components/Faq.vue";
import Contact from "../components/Contact.vue";
import Document from "../pages/document.vue";
import Other from "../pages/other.vue";

const routes = [
    {
        path: "/",
        name: "home",
        component: Home,
        children: [
            { path: "document", name: "document", component: Document },
            { path: "other", name: "other", component: Other },
        ],
    },
    { path: "/faq", name: "faq", component: Faq },
    { path: "/contact", name: "contact", component: Contact },
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

export default router;
