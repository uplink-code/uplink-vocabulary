// Generated from vocabulary/schemas/Reservation.json by vocabulary/codegen — do not edit.

/// What was booked. Flights carry `segments`; hotels carry `stay`.
public struct ReservationKind: RawRepresentable, Codable, Hashable, Sendable {
    public let rawValue: String
    public init(rawValue: String) { self.rawValue = rawValue }

    public static let flight = ReservationKind(rawValue: "flight")
    public static let hotel = ReservationKind(rawValue: "hotel")
    public static let car = ReservationKind(rawValue: "car")
    public static let rail = ReservationKind(rawValue: "rail")
}

public struct FlightSegment: Codable, Hashable, Sendable {
    /// Operating carrier code or name ('WN', 'Delta').
    public let carrier: String?
    public let flightNumber: String?
    /// Departure airport code ('SFO').
    public let origin: String
    /// Arrival airport code ('AUS').
    public let destination: String
    /// Scheduled departure, provider-formatted (usually ISO-8601 with offset).
    public let departsAt: String?
    /// Scheduled arrival, provider-formatted.
    public let arrivesAt: String?
    /// Fare or cabin name as the provider words it ('Wanna Get Away', 'Comfort+').
    public let cabin: String?
    public let seat: String?
    /// Per-leg status ('on time', 'delayed', 'cancelled'). Free-form.
    public let status: String?

    public init(carrier: String? = nil, flightNumber: String? = nil, origin: String, destination: String, departsAt: String? = nil, arrivesAt: String? = nil, cabin: String? = nil, seat: String? = nil, status: String? = nil) {
        self.carrier = carrier
        self.flightNumber = flightNumber
        self.origin = origin
        self.destination = destination
        self.departsAt = departsAt
        self.arrivesAt = arrivesAt
        self.cabin = cabin
        self.seat = seat
        self.status = status
    }
}

/// Lodging details. Present when `kind` is 'hotel'.
public struct HotelStay: Codable, Hashable, Sendable {
    /// Hotel name ('Hilton Austin').
    public let property: String
    public let address: String?
    /// Check-in date or date-time, provider-formatted.
    public let checkIn: String?
    /// Check-out date or date-time, provider-formatted.
    public let checkOut: String?
    public let roomType: String?
    public let nights: Double?
    public let guests: Double?
    /// Nightly rate, human-formatted with currency.
    public let rate: String?

    public init(property: String, address: String? = nil, checkIn: String? = nil, checkOut: String? = nil, roomType: String? = nil, nights: Double? = nil, guests: Double? = nil, rate: String? = nil) {
        self.property = property
        self.address = address
        self.checkIn = checkIn
        self.checkOut = checkOut
        self.roomType = roomType
        self.nights = nights
        self.guests = guests
        self.rate = rate
    }
}

/// One travel booking — a flight itinerary, hotel stay, car rental, or rail ticket — under a single confirmation code. `kind` says which of `segments` or `stay` carries the detail, so one trips renderer covers every travel connector.
public struct Reservation: VocabularyEntity {
    public static let vocabularyType = "uplink:Reservation/v1"

    /// Provider confirmation or record locator ('ABC123', '1234567890'). Kept as a string.
    public let confirmationCode: String
    /// What was booked. Flights carry `segments`; hotels carry `stay`.
    public let kind: ReservationKind
    /// Booking status as the provider words it ('confirmed', 'checked in', 'cancelled', 'completed'). Free-form.
    public let status: String?
    /// Airline, hotel brand, or rental company ('Southwest', 'Hilton', 'Hertz').
    public let provider: String?
    /// First travel date — departure or check-in — provider-formatted.
    public let startDate: String?
    /// Last travel date — final arrival or check-out — provider-formatted.
    public let endDate: String?
    /// Names on the booking as the provider shows them.
    public let travelers: [String]?
    /// Amount paid or due, human-formatted with currency. Omit for award bookings with no cash total.
    public let total: String?
    /// ISO 4217 code for `total` ('USD').
    public let currency: String?
    /// Points or miles redeemed for this booking, when it was an award.
    public let pointsUsed: Double?
    /// Flight legs in travel order. Present when `kind` is 'flight'.
    public let segments: [FlightSegment]?
    /// Lodging details. Present when `kind` is 'hotel'.
    public let stay: HotelStay?
    /// Manage-booking page on the provider.
    public let url: String?

    public init(confirmationCode: String, kind: ReservationKind, status: String? = nil, provider: String? = nil, startDate: String? = nil, endDate: String? = nil, travelers: [String]? = nil, total: String? = nil, currency: String? = nil, pointsUsed: Double? = nil, segments: [FlightSegment]? = nil, stay: HotelStay? = nil, url: String? = nil) {
        self.confirmationCode = confirmationCode
        self.kind = kind
        self.status = status
        self.provider = provider
        self.startDate = startDate
        self.endDate = endDate
        self.travelers = travelers
        self.total = total
        self.currency = currency
        self.pointsUsed = pointsUsed
        self.segments = segments
        self.stay = stay
        self.url = url
    }
}
