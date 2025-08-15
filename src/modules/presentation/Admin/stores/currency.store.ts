import { defineStore } from "pinia";
import { reactive, ref } from "vue";
import { CurrencyEntity } from "@/modules/domain/entities/currency.entity";
import { ApiCurrencyRepository } from "@/modules/infrastructure/api-currency.repository";
import { CurrencyServiceImpl } from "@/modules/application/services/currency.service";
import type { CreateCurrencyDTO, UpdateCurrencyDTO } from "@/modules/application/dtos/currency.dto";
import type { CurrencyApiModel } from "@/modules/interfaces/currency.interface";

export const currencyFormModel = reactive({
  name: "",
  code: "",
});
export const formState = ref({
  addMore: [
    {
      name: "",
      code: "",
    },
  ],
});

const currencyService = () => {
  const currencyRepo = new ApiCurrencyRepository();
  return new CurrencyServiceImpl(currencyRepo);
};

export const currencyStore = defineStore("currency-store", () => {
  const currenciesService = currencyService();

  // State
  const currencies = ref<CurrencyApiModel[]>([]);
  const currentCurrency = ref<CurrencyApiModel | null>(null);
  const loading = ref(false);
  const error = ref<Error | null>(null);
  const createModalVisible = ref(false);
  const editModalVisible = ref(false);
  const deleteModalVisible = ref(false);
  const selectedCurrency = ref<CurrencyApiModel | null>(null);
  const search = ref("");
  const pagination = ref({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  });

  // Actions
  const setPagination = (newPagination: { page: number; limit: number; total: number }) => {
    pagination.value.page = newPagination.page || 1;
    pagination.value.limit = newPagination.limit || 10;
    pagination.value.total = newPagination.total;
  };

  const currenciesList = async () => {
    loading.value = true;
    try {
      const result = await currenciesService.getAll({
        page: pagination.value.page,
        limit: pagination.value.limit,
        search: search.value, // Always respect the current search string!
      });
      currencies.value = result.data.map((currency: CurrencyEntity) => ({
        id: currency.getId() ?? "",
        name: currency.getName(),
        code: currency.getCode(),
        createdAt: currency.getCreatedAt(),
        updatedAt: currency.getUpdatedAt(),
      }));
      pagination.value = {
        page: result.page,
        limit: result.limit,
        total: result.total,
        totalPages: result.totalPages,
      };
    } finally {
      loading.value = false;
    }
  };

  const handleSearch = async () => {
    setPagination({
      page: 1,
      limit: pagination.value.limit,
      total: pagination.value.total,
    });
    await currenciesList();
  };

  const createCurrency = async (input: CreateCurrencyDTO[]) => {
    loading.value = true;
    try {
      await currenciesService.create(input);
      await currenciesList();
    } finally {
      loading.value = false;
    }
  };

  const updateCurrency = async (id: string, input: UpdateCurrencyDTO) => {
    loading.value = true;
    try {
      await currenciesService.update(id, input);
      await currenciesList();
    } finally {
      loading.value = false;
    }
  };

  const deleteCurrency = async (id: string) => {
    loading.value = true;
    try {
      await currenciesService.delete(id);
      await currenciesList();
    } finally {
      loading.value = false;
    }
  };

  const showCreateModal = () => {
    formState.value = {
      addMore: [
        {
          code: "",
          name: "",
        },
      ],
    };
    createModalVisible.value = true;
  };

  const showEditModal = (record: CurrencyApiModel) => {
    selectedCurrency.value = record;
    currencyFormModel.name = record.name;
    currencyFormModel.code = record.code || "";
    editModalVisible.value = true;
  };

  const showDeleteModal = (record: CurrencyApiModel) => {
    selectedCurrency.value = record;
    deleteModalVisible.value = true;
  };

  const moreFunction = () => {
    formState.value.addMore.push({ name: "", code: "" });
  };

  const removeMore = (index: number) => {
    formState.value.addMore.splice(index, 1);
  };

  const resetFormState = () => {
    formState.value = {
      addMore: [
        {
          code: "",
          name: "",
        },
      ],
    };
  };

  return {
    // State
    currencyFormModel,
    formState,
    currencies,
    currentCurrency,
    loading,
    error,
    pagination,
    createModalVisible,
    editModalVisible,
    deleteModalVisible,
    selectedCurrency,
    search,

    // Actions
    setPagination,
    currenciesList,
    handleSearch,
    createCurrency,
    updateCurrency,
    deleteCurrency,
    showCreateModal,
    showEditModal,
    showDeleteModal,
    moreFunction,
    removeMore,
    resetFormState,
  };
});
