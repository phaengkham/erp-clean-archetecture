import { computed, h } from "vue";
import type { ItemType } from "./interfaces/menu.interface";
import { Icon } from "@iconify/vue";
import router from "../router/index";
import { t } from "@/common/config/i18n/i18n.config";

function logout() {
  localStorage.clear();
  router
    .push({
      name: "login",
    })
    .catch(() => {});
}
export const menuItems = computed<ItemType[]>(() => [
  {
    label: t("menu-sidebar.menu"),
    children: [
      {
        key: "dashboard",
        label: t("menu-sidebar.dashboard"),
        icon: () =>
          h("div", {}, [
            h(Icon, {
              icon: "ic:baseline-pie-chart",
              class: "text-base",
            }),
          ]),
      },
      {
        key: "",
        label: t("menu-sidebar.manage_info"),
        icon: () =>
          h("div", {}, [
            h(Icon, {
              icon: "ic:round-filter-list",
              class: "text-base",
            }),
          ]),
        children: [
          {
            key: "departmentList",
            label: t("menu-sidebar.department"),
            icon: () =>
              h("div", {}, [
                h(Icon, {
                  icon: "ic:outline-lan",
                  class: "text-base",
                }),
              ]),
          },
          {
            key: "currencies.index",
            label: t("menu-sidebar.currency"),
            icon: () =>
              h("dev", {}, [
                h(Icon, {
                  icon: "ic:round-currency-exchange",
                  class: "text-base",
                }),
              ]),
          },
          {
            key: "positions.index",
            label: t("menu-sidebar.position"),
            icon: () =>
              h("dev", {}, [
                h(Icon, {
                  icon: "ic:round-person-pin",
                  class: "text-base",
                }),
              ]),
          },
          {
            key: "banks.index",
            label: t("menu-sidebar.banks"),
            icon: () =>
              h("dev", {}, [
                h(Icon, {
                  icon: "ic:baseline-account-balance",
                  class: "text-base",
                }),
              ]),
          },
          {
            key: "document-types",
            label: t("menu-sidebar.document_type"),
            icon: () =>
              h("dev", {}, [
                h(Icon, {
                  icon: "ic:baseline-assignment",
                  class: "text-base",
                }),
              ]),
          },
        ],
      },
    ],

    type: "group",
  },
  {
    label: "",
    children: [
      { type: "divider" },

      {
        key: "12",
        label: t("menu-sidebar.user_manage"),
        icon: () =>
          h("div", {}, [
            h(Icon, {
              icon: "mdi:user",
              class: "text-base",
            }),
          ]),
        children: [
          {
            key: "userList",
            label: t("menu-sidebar.user"),
          },
          {
            key: "roleList",
            label: t("menu-sidebar.role"),
          },
          {
            key: "permissionsList",
            label: t("menu-sidebar.permission"),
          },
        ],
      },
    ],
    type: "group",
  },
  {
    label: t("menu-sidebar.report"),
    children: [
      {
        key: "payments",
        label: t("menu-sidebar.report"),
        icon: () =>
          h("div", {}, [
            h(Icon, {
              icon: "material-symbols:signal-cellular-alt-rounded",
              class: "text-base",
            }),
          ]),
      },
      {
        key: "logout",
        label: t("menu-sidebar.logout"),
        icon: () =>
          h("div", {}, [
            h(Icon, {
              icon: "streamline:interface-logout-circle-arrow-enter-right-logout-point-circle",
              class: "text-base",
            }),
          ]),
        onClick: logout,
      },
    ],
    type: "group",
  },
]);
