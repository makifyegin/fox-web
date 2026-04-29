import { foxApi } from "./baseApi"

export interface Booking {

id: number;
availability_id: number;
booker_id: number;
start_time: string; 
duration: number; 
interview_type: string; 
status: string; 
created_at: string; 
updated_at: string; 
verification_token: string
    
}

const bookingsApi = foxApi.injectEndpoints(
    {
        endpoints: (build) => ({
            getBookings: build.query<Booking[], void>({
                query: () => "bookings",
                providesTags: ["Booking"],
            }),
        }),
    }
)

export const { useGetBookingsQuery } = bookingsApi;