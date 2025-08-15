import type { RouteRecordRaw } from "vue-router";
import PositionListView from "../views/position/PositionListView.vue";

export const positionRoutes: RouteRecordRaw[] = [
  {
    path: "/positions",
    name: "positions.index",
    component: PositionListView,
    meta: {
      Title: "Positions",
      requiresAuth: true,
    },
  },
];
