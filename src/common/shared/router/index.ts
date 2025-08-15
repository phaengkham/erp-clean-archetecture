import { dashboardRoute } from "@/modules/presentation/Admin/dashboard/router";
import { departmentRoutes } from "@/modules/presentation/Admin/router/departments/department.routers";
import { createRouter, createWebHistory } from "vue-router";
import type { RouteRecordRaw } from "vue-router";
import { userRoutes } from "@/modules/presentation/Admin/router/userRoutes";
import { authRoutes } from "@/modules/presentation/Admin/router/loginRoutes";
import { authGuard } from "@/modules/presentation/Admin/router/guards/auth.guard";
import { currencyRoutes } from "@/modules/presentation/Admin/router/currencies.routers";
import { documentTyepRountes } from "@/modules/presentation/Admin/router/documentTypeRoutes";
import { positionRoutes } from "@/modules/presentation/Admin/router/positionRoutes";
import { banksRountes } from "@/modules/presentation/Admin/router/bankRoutes";

const routes: RouteRecordRaw[] = [
  {
    path: "/admin",
    component: () => import("../layouts/BaseLayout.vue"),
    children: [
      ...dashboardRoute,
      ...departmentRoutes,
      ...currencyRoutes,
      ...documentTyepRountes,
      ...userRoutes,
      ...positionRoutes,
      ...banksRountes,
    ],
  },
  ...authRoutes,

  {
    path: "/:pathMatch(.*)*",
    name: "not-found",
    component: () => import("@/modules/presentation/Admin/views/NotFoundPage.vue"),
    meta: {
      layout: "blank",
      requiresAuth: false,
    },
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: routes,
});

router.beforeEach(authGuard);

router.afterEach((to) => {
  document.title = `${to.meta.title || "HAL ERP"} - HAL ERP System`;
});

export default router;
