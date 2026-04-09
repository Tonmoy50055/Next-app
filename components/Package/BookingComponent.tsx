
type props = {
    bookingTerms: string[]
}

const BookingComponent = ({ bookingTerms }: props) => {
    return (
        <div className="space-y-6">
            {bookingTerms.map((term, index) => {
                const firstColonIndex = term.indexOf(":");
                const title = term.substring(0, firstColonIndex);
                const description = term.substring(firstColonIndex + 1);

                return (
                    <div key={index}>
                        <p className="text-gray-600 text-sm font-bold">{title.trim()}</p>
                        <p className="mt-0.5">{description.trim()}</p>
                    </div>
                );
            })}
        </div>
    );
}

export default BookingComponent