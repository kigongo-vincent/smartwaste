import { UserStoreI } from "../store/AuthStore";

const API_BASE_URL = import.meta.env.VITE_API_URL;

export interface APIResponse<T> {
  msg: string;
  data: T;
  status: number;
}
export const Post = async <T, U>(
  path: string,
  data: T,
): Promise<APIResponse<U>> => {
  try {
    const res = await fetch(`${API_BASE_URL}/${path}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization:
          "Bearer " +
          (
            JSON.parse(
              localStorage?.getItem("_jdncjnsckchsbchkbcknsncknksjncchbfk") ||
                "",
            ) as { state: UserStoreI }
          )?.state?.token,
      },
      body: JSON.stringify(data),
    });
    const responseData = await res.json();
    console.log(localStorage?.getItem("_jdncjnsckchsbchkbcknsncknksjncchbfk"));
    return { ...responseData, status: res.status } as APIResponse<U>;
  } catch (error) {
    throw error;
  }
};

export const Put = async <T, U>(
  path: string,
  data: T,
): Promise<APIResponse<U>> => {
  try {
    const res = await fetch(`${API_BASE_URL}/${path}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization:
          "Bearer " +
          (
            JSON.parse(
              localStorage?.getItem("_jdncjnsckchsbchkbcknsncknksjncchbfk") ||
                "",
            ) as { state: UserStoreI }
          )?.state?.token,
      },
      body: JSON.stringify(data),
    });
    const responseData = await res.json();
    return { ...responseData, status: res.status } as APIResponse<U>;
  } catch (error) {
    throw error;
  }
};

export const Get = async <T>(path: string): Promise<APIResponse<T | T[]>> => {
  try {
    const res = await fetch(`${API_BASE_URL}/${path}`, {
      headers: {
        Authorization:
          "Bearer " +
          (
            JSON.parse(
              localStorage?.getItem("_jdncjnsckchsbchkbcknsncknksjncchbfk") ||
                "",
            ) as { state: UserStoreI }
          )?.state?.token,
      },
    });

    const responseData: APIResponse<T | T[]> = await res.json();
    return responseData;
  } catch (error) {
    throw error;
  }
};

export interface StatCardI {
  value: string | number;
  title: string;
  caption?: string;
}

export const getStatCards = async (): Promise<APIResponse<StatCardI[]>> => {
  return Get<StatCardI[]>("analytics/stat-cards") as Promise<
    APIResponse<StatCardI[]>
  >;
};

export interface CollectionPoint {
  id: number;
  lat: number;
  lng: number;
}

export const getCollectionPoints = async (): Promise<
  APIResponse<CollectionPoint[]>
> => {
  return Get<CollectionPoint[]>("heatmap/collection-points") as Promise<
    APIResponse<CollectionPoint[]>
  >;
};

export interface ReportUser {
  ID: number;
  email: string;
  phone: string;
  photo: string;
  role?: "admin" | "resident";
}

export interface Report {
  ID: number;
  image: string;
  location: {
    name: string;
    lat: number;
    lng: number;
    address?: string;
    city?: string;
    country?: string;
  };
  userId: number;
  user: ReportUser;
  status?: string;
  createdAt: string;
  CreatedAt: string;
}

export const getAllReports = async (): Promise<APIResponse<Report[]>> => {
  return Get<Report[]>("reports") as Promise<APIResponse<Report[]>>;
};

export const getReportsByUser = async (): Promise<APIResponse<Report[]>> => {
  return Get<Report[]>("reports/me") as Promise<APIResponse<Report[]>>;
};

export const updateReport = async (
  reportId: number,
  data: Partial<Report>,
): Promise<APIResponse<Report>> => {
  return Put<Partial<Report>, Report>(`reports/${reportId}`, data);
};
