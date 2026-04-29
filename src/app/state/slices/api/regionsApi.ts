import { foxApi } from "./baseApi";

export interface Region {
    id: number;
    name: string;
    country_id: number;
}

const regionsApi = foxApi.injectEndpoints({
    endpoints: (build) => ({
        getRegions: build.query<Region[], string>({
            query: (countryCode) => `countries/${countryCode}/regions`,
            providesTags: ["Region"],
        }),
    }),
});

export const { useGetRegionsQuery } = regionsApi;