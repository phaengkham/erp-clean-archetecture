<script setup lang="ts">
import UploadFile from "@/common/shared/components/Upload/UploadFile.vue";
import { useI18n } from "vue-i18n";

const { t } = useI18n();
</script>

<template>
  <div>{{ t("dashboard") }}</div>
  <UploadFile upload-text="ອັບໂຫຼດຮູບພາບ" />
</template>
