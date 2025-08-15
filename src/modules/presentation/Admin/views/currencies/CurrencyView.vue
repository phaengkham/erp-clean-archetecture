<script setup lang="ts">
import { onMounted, watch, ref } from "vue";
import { useI18n } from "vue-i18n";
import UiButton from "@/common/shared/components/button/UiButton.vue";
import UiModal from "@/common/shared/components/Modal/UiModal.vue";
import Table from "@/common/shared/components/table/Table.vue";
import UiFormItem from "@/common/shared/components/Form/UiFormItem.vue";
import UiForm from "@/common/shared/components/Form/UiForm.vue";
import UiInput from "@/common/shared/components/Input/UiInput.vue";
import InputSearch from "@/common/shared/components/Input/InputSearch.vue";
import { currencyRules } from "./validation/currency.validate";
import { CurrencyValidate } from "./validation/create.validate";
import { useNotification } from "@/modules/shared/utils/useNotification";
import { currencyStore } from "../../stores/currency.store";
import { columns } from "./column";

const { t } = useI18n();
const store = currencyStore();
const notify = useNotification();
const formRef = ref();

onMounted(async () => {
  await store.currenciesList();
});

watch(
  () => store.createModalVisible,
  (visible) => {
    if (!visible) {
      store.resetFormState();
      formRef.value?.resetFields();
    }
  }
);

watch(
  () => store.search,
  async (newVal) => {
    if (newVal === "") {
      store.setPagination({
        page: 1,
        limit: store.pagination.limit,
        total: store.pagination.total,
      });
      await store.currenciesList();
    }
  }
);

type TablePaginationType = {
  current?: number;
  pageSize?: number;
  total?: number;
};

const handleTableChange = async (pagination: TablePaginationType) => {
  store.setPagination({
    page: pagination.current || 1,
    limit: pagination.pageSize || 10,
    total: pagination.total ?? store.pagination.total,
  });
  await store.currenciesList();
};

const handleCreate = async (): Promise<void> => {
  try {
    store.loading = true;
    await formRef.value.submitForm();

    const input = store.formState.addMore
      .filter((item) => item.name && item.code)
      .map((item) => ({
        name: item.name,
        code: item.code,
      }));
    await store.createCurrency(input);

    notify.success(t("currency.notify.created"));
    store.createModalVisible = false;
  } finally {
    store.loading = false;
  }
};

const handleEdit = async (): Promise<void> => {
  try {
    store.loading = true;
    await formRef.value.submitForm();

    if (store.selectedCurrency) {
      const id = store.selectedCurrency.id.toString();
      await store.updateCurrency(id, {
        id,
        name: store.currencyFormModel.name,
        code: store.currencyFormModel.code,
      });
      notify.success(t("currency.notify.update"));
    }
    store.editModalVisible = false;
  } finally {
    store.loading = false;
  }
};

const handleDelete = async (): Promise<void> => {
  if (!store.selectedCurrency) return;
  store.loading = true;
  try {
    const id = store.selectedCurrency.id.toString();
    await store.deleteCurrency(id);
    notify.success(t("currency.notify.delete"));
  } finally {
    store.deleteModalVisible = false;
    store.loading = false;
  }
};
</script>

<template>
  <div class="unit-list-container p-6">
    <div class="mb-4 gap-4">
      <h1 class="text-2xl font-semibold">
        {{ $t("currency.title") }}
      </h1>
      <div class="flex justify-between gap-20">
        <div class="w-[20rem]">
          <InputSearch
            v-model:value="store.search"
            @keyup.enter="store.handleSearch"
            :placeholder="t('currency.placeholder.search')"
          />
        </div>
        <UiButton
          type="primary"
          icon="ant-design:plus-outlined"
          @click="store.showCreateModal"
          colorClass="flex items-center"
        >
          {{ $t("currency.add") }}
        </UiButton>
      </div>
      <div class="total-item mt-4 text-slate-700">
        <a-tag color="red"
          >{{ t("currency.total") }}: {{ store.pagination.total }}
          {{ t("currency.currency") }}</a-tag
        >
      </div>
    </div>

    <!--  Table -->
    <Table
      :columns="columns(t)"
      :dataSource="store.currencies"
      :pagination="{
        current: store.pagination.page,
        pageSize: store.pagination.limit,
        total: store.pagination.total,
        showSizeChanger: true,
        pageSizeOptions: ['10', '20', '50', '100'],
      }"
      row-key="id"
      :loading="store.loading"
      @change="handleTableChange"
    >
      <template #actions="{ record }">
        <div class="flex items-center justify-center gap-2">
          <UiButton
            type=""
            icon="ant-design:edit-outlined"
            size="small"
            @click="store.showEditModal(record)"
            colorClass="flex items-center justify-center text-orange-400"
          />
          <UiButton
            type=""
            danger
            icon="ant-design:delete-outlined"
            colorClass="flex items-center justify-center text-red-700"
            size="small"
            @click="store.showDeleteModal(record)"
          />
        </div>
      </template>
    </Table>

    <!-- Create Modal -->
    <UiModal
      :title="t('currency.header_form.add')"
      :visible="store.createModalVisible"
      :confirm-loading="store.loading"
      @update:visible="store.createModalVisible = $event"
      @ok="handleCreate"
      @cancel="store.createModalVisible = false"
      :okText="t('button.save')"
      :cancelText="t('button.cancel')"
    >
      <UiForm ref="formRef" :model="store.formState" :rules="CurrencyValidate(t)">
        <div class="group" v-for="(input, index) in store.formState.addMore" :key="index">
          <p v-if="index !== 0" class="text-slate-600 text-sm">
            {{ t("currency.header_form.add") }} {{ index }}
          </p>

          <UiFormItem
            :label="t('currency.field.code')"
            :name="['addMore', index.toString(), 'code']"
            required
          >
            <UiInput v-model="input.code" :placeholder="t('currency.placeholder.code')" />
          </UiFormItem>

          <UiFormItem
            :label="t('currency.field.name')"
            :name="['addMore', index.toString(), 'name']"
            required
          >
            <UiInput v-model="input.name" :placeholder="t('currency.placeholder.name')" />
          </UiFormItem>

          <div class="add -mt-5 mb-4 flex gap-2">
            <UiButton
              size="small"
              icon="ant-design:plus-outlined"
              @click="store.moreFunction"
              colorClass="flex items-center"
            />
            <UiButton
              type="primary"
              size="small"
              icon="ant-design:minus-outlined"
              :disabled="index === 0"
              @click="store.removeMore(index)"
              colorClass="flex items-center"
            />
          </div>
        </div>
      </UiForm>
    </UiModal>

    <!-- Edit Modal -->
    <UiModal
      :title="t('currency.header_form.edit')"
      :visible="store.editModalVisible"
      :confirm-loading="store.loading"
      @update:visible="store.editModalVisible = $event"
      @ok="handleEdit"
      @cancel="store.editModalVisible = false"
      :okText="t('button.edit')"
      :cancelText="t('button.cancel')"
    >
      <UiForm ref="formRef" :model="store.currencyFormModel" :rules="currencyRules(t)">
        <UiFormItem :label="t('currency.field.code')" name="code" required>
          <UiInput
            v-model="store.currencyFormModel.code"
            :placeholder="t('currency.placeholder.code')"
          />
        </UiFormItem>
        <UiFormItem :label="t('currency.field.name')" name="name" required>
          <UiInput
            v-model="store.currencyFormModel.name"
            :placeholder="t('currency.placeholder.name')"
          />
        </UiFormItem>
      </UiForm>
    </UiModal>

    <!-- Delete Confirmation Modal -->
    <UiModal
      :title="t('currency.alert.confirm')"
      :visible="store.deleteModalVisible"
      :confirm-loading="store.loading"
      @update:visible="store.deleteModalVisible = $event"
      @ok="handleDelete"
      @cancel="store.deleteModalVisible = false"
      :okText="t('button.ok')"
      :cancelText="t('button.cancel')"
      okType="primary"
    >
      <p>{{ $t("currency.alert.message") }}: "{{ store.selectedCurrency?.name }}"?</p>
      <p class="text-red-500">
        {{ t("currency.alert.remark") }}
      </p>
    </UiModal>
  </div>
</template>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Noto+Sans+Lao&display=swap");
.unit-list-container {
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
}
.total-item .ant-tag {
  font-family: "Noto Sans Lao", sans-serif;
  font-size: 14px;
}
</style>
