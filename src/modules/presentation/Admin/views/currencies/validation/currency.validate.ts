export const currencyRules = (t: (key: string) => string) => ({
  name: [
    {
      required: true,
      message: t("currrency.error.name"),
      trigger: "blur",
    },
  ],
  code: [
    {
      required: true,
      message: t("currency.error.code"),
      trigger: "blur",
    },
  ],
});
