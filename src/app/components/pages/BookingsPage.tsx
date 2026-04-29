import { useGetBookingsQuery } from "../../state/slices/api/bookingsApi";

export const BookingsPage = () => {
    const { data: bookings, isLoading, error } = useGetBookingsQuery();
    
    if (isLoading) return <p>Loading bookings…</p>;
    if (error) return <p>Failed to load bookings.</p>;
    
    return (
        <section>
            <h1>Bookings</h1>
            <p>{bookings?.length} bookings loaded from fox-api</p>
            <ul>
                {bookings?.map((booking) => (
                    <li key={booking.id}>
                        Booking ID: {booking.id}, Status: {booking.status}
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default BookingsPage;