import type { RouteRecordRaw } from "vue-router";
import BankListView from "../views/bank/BankListView.vue";
export const banksRountes: RouteRecordRaw[] = [
  {
    path: "/banks",
    name: "banks.index",
    component: BankListView,
    meta: {
      Title: "banks",
      requireAuth: true,
    },
  },
];
