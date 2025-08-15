<script setup lang="ts">
import { useI18n } from "vue-i18n";
const { t } = useI18n();
</script>
<template>
  <div class="position-container p-6">
    <div class="flex justify-between items-center mb-6">
      <div>
        <h1 class="text-2xl font-semibold">
          {{ t("positions.title") }}
        </h1>
      </div>
    </div>
  </div>
</template>
<style scoped>
.position-container {
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 1px 2 px rgba(0, 0, 0, 0.5);
}
</style>
