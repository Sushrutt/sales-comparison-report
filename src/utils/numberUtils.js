export const parseCurrency = (value) => {
  if (!value) return 0;
  return Number(value.replace(/[₹,]/g, ""));
};
