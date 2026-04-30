import { useGetBookingsQuery } from "../../state/slices/api/bookingsApi";
import {Container, ListGroup, ListGroupItem} from "reactstrap"

export const BookingsPage = () => {
    const { data: bookings, isLoading, error } = useGetBookingsQuery();
    
    if (isLoading) return <p>Loading bookings…</p>;
    if (error) return <p>Failed to load bookings.</p>;
    
    return (
        <Container>
            <h1>Bookings</h1>
            <p>{bookings?.length} bookings loaded from fox-api</p>
            <ListGroup>
                {bookings?.map((booking) => (
                    <ListGroupItem key={booking.id}>
                        Booking ID: {booking.id}, Status: {booking.status}
                    </ListGroupItem>
                ))}
            </ListGroup>
        </Container>
    );
}

export default BookingsPage;