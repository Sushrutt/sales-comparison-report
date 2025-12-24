import axios from "axios";

const BASE_URL =
  import.meta.env.PROD
    ? "http://74.225.26.105:8000"
    : "/api";

export const fetchSalesData = async () => {
  const response = await axios.get(
    `${BASE_URL}/salecomparison/lmtd/gsm`
  );
  return response.data;
};
