import { foxApi } from "./baseApi";

export interface Country {
    id: number;
    name: string;
    code: string;
}

const countriesApi = foxApi.injectEndpoints({
    endpoints: (build) => ({
        getCountries: build.query<Country[], void>({
            query: () => "countries",
            providesTags: ["Country"],
        }),
    }),
});

export const { useGetCountriesQuery } = countriesApi;