import axios, {
  type AxiosResponse,
  type CreateAxiosDefaults,
  type ResponseType,
} from "axios";
import queryClient from "./queryClient";
import { navigate } from "@/lib/navigate";

const options: CreateAxiosDefaults = {
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
};

const httpRefreshTokenClient = axios.create(options);

httpRefreshTokenClient.interceptors.response.use(
  (response: AxiosResponse) => response.data
);

const httpClient = axios.create(options);

httpClient.interceptors.response.use(
  (response) => response.data,
  async (error) => {
    const { config } = error;
    const { status, data } = error.response;

    if (
      status === 401 &&
      data?.errorCode === "InvalidAccessToken"
    ) {
      try {
        await httpRefreshTokenClient.get(
          "/auth/refresh-token"
        );
        return httpRefreshTokenClient(config);
      } catch (error) {
        queryClient.clear();

        navigate("/login", {
          state: { redirectUrl: window.location.pathname },
        });
      }
    }
    return Promise.reject({ status, ...data });
  }
);

export default httpClient;
