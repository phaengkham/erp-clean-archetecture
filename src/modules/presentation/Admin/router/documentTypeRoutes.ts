import type { RouteRecordRaw } from "vue-router";
import DocumentType from "../views/document-types/DocumentTypeView.vue";

export const documentTyepRountes: RouteRecordRaw[] = [
  {
    path: "/document-types",
    name: "document-types",
    component: DocumentType,
    meta: {
      title: "Document Types",
      rquiredAuth: true,
    },
  },
];
