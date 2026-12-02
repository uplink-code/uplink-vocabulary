// Generated from vocabulary/schemas/PostalAddress.json by vocabulary/codegen — do not edit.

/// A postal address. Free-form strings so non-US formats fit.
public struct PostalAddress: VocabularyEntity {
    public static let vocabularyType = "uplink:PostalAddress/v1"

    /// Street address.
    public let line1: String?
    /// Apartment, suite, unit.
    public let line2: String?
    public let city: String?
    /// State, province or region code (e.g. 'CA').
    public let state: String?
    public let postalCode: String?
    /// Country code or name (e.g. 'US').
    public let country: String?

    public init(line1: String? = nil, line2: String? = nil, city: String? = nil, state: String? = nil, postalCode: String? = nil, country: String? = nil) {
        self.line1 = line1
        self.line2 = line2
        self.city = city
        self.state = state
        self.postalCode = postalCode
        self.country = country
    }
}
