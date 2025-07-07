// src/router/index.ts
import type { RouteRecordRaw } from "vue-router";

export const authRoutes: RouteRecordRaw[] = [
  {
    path: "/login",
    name: "login",
    component: () => import("@/modules/presentation/Admin/views/authentication/LoginPage.vue"),
    meta: { requiresAuth: false },
  },
];

