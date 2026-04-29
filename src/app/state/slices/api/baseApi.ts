import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const FOX_API_BASE_URL = "http://localhost:3000/api/v1";

const foxApi = createApi({
    reducerPath: "foxApi",
    baseQuery: fetchBaseQuery({ baseUrl: FOX_API_BASE_URL }),
    tagTypes: ["Country", "Region", "Availability", "Booking"],
    endpoints: () => ({}),
});

export { foxApi };