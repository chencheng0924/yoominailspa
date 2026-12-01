import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      name: "Home",
      component: () => import("@/views/home.vue"),
    },
    {
      path: "/service",
      name: "Service",
      component: () => import("@/views/service.vue"),
    },
  ],
  scrollBehavior(to) {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior = reduce ? "auto" : "smooth";
    if (!to.hash) return { top: 0, behavior };

    return new Promise((resolve) => {
      let frames = 0;
      const attempt = () => {
        const el = document.getElementById(decodeURIComponent(to.hash.slice(1)));
        if (el) {
          const header = document.querySelector(".site-header");
          const top = header ? header.getBoundingClientRect().height : 92;
          resolve({ el: to.hash, top, behavior });
          return;
        }
        frames += 1;
        if (frames > 20) {
          resolve({ top: 0, behavior });
          return;
        }
        requestAnimationFrame(attempt);
      };
      attempt();
    });
  },
});

export default router;
