// Generated from vocabulary/schemas/PaymentMethod.json by vocabulary/codegen — do not edit.

/// Kind of payment instrument. 'card' covers credit/debit; 'bank' is direct ACH or SEPA; 'wallet' covers third-party (PayPal, Google Play, Apple Pay, mobile carrier).
public struct PaymentMethodKind: RawRepresentable, Codable, Hashable, Sendable {
    public let rawValue: String
    public init(rawValue: String) { self.rawValue = rawValue }

    public static let card = PaymentMethodKind(rawValue: "card")
    public static let bank = PaymentMethodKind(rawValue: "bank")
    public static let wallet = PaymentMethodKind(rawValue: "wallet")
}

/// A payment instrument attached to an account — card, bank account, or third-party wallet. Vertical-agnostic: applies to subscription services (Netflix, Spotify), insurance, utilities, or anywhere a provider stores a means of billing.
public struct PaymentMethod: VocabularyEntity {
    public static let vocabularyType = "uplink:PaymentMethod/v1"

    /// Kind of payment instrument. 'card' covers credit/debit; 'bank' is direct ACH or SEPA; 'wallet' covers third-party (PayPal, Google Play, Apple Pay, mobile carrier).
    public let type: PaymentMethodKind
    /// Card network or bank brand ('Visa', 'Mastercard', 'Amex', 'Chase'). Free-form so uncommon providers slot in without a schema bump.
    public let brand: String?
    /// Last four digits of the account number, masked for display. Omit if the provider doesn't expose it.
    public let lastFour: String?
    /// Human-formatted summary the provider shows the user (e.g. 'Visa ending in 4242', 'Chase ····5678').
    public let description: String?
    /// Card expiry in MM/YY format when applicable. Absent for bank / wallet methods.
    public let expiry: String?
    /// Third-party partner brand for wallet methods (e.g. 'PayPal', 'Google Play', 'Verizon'). Omit for card / bank.
    public let partner: String?
    /// Whether this is the default payment method the provider will bill next. Exactly one payment method should be primary in a well-formed set; consumers can treat multiple-primary as an error to surface.
    public let isPrimary: Bool
    /// Who holds the instrument when it isn't the signed-in user (e.g. 'Family organizer'). Absent for the user's own methods.
    public let heldBy: String?

    public init(type: PaymentMethodKind, brand: String? = nil, lastFour: String? = nil, description: String? = nil, expiry: String? = nil, partner: String? = nil, isPrimary: Bool, heldBy: String? = nil) {
        self.type = type
        self.brand = brand
        self.lastFour = lastFour
        self.description = description
        self.expiry = expiry
        self.partner = partner
        self.isPrimary = isPrimary
        self.heldBy = heldBy
    }
}
