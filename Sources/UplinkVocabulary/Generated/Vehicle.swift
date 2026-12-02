// Generated from vocabulary/schemas/Vehicle.json by vocabulary/codegen — do not edit.

/// A vehicle listed on an insurance policy or account. Covers cars, trucks, SUVs, motorcycles, boats, RVs.
public struct Vehicle: VocabularyEntity {
    public static let vocabularyType = "uplink:Vehicle/v1"

    /// Stable identifier from the source system. VIN when available, otherwise carrier-issued vehicle id.
    public let id: String
    /// Vehicle Identification Number when present. 17 characters for post-1981 US vehicles.
    public let vin: String?
    /// Model year.
    public let year: Int
    /// Manufacturer (e.g. 'CHEVROLET', 'TOYOTA').
    public let make: String
    /// Model name (e.g. 'SILVERADO C1500K1500', 'SIENNA').
    public let model: String
    /// Optional body style label from the source (e.g. 'CREW PICKUP', 'SEDAN').
    public let bodyStyle: String?
    /// Reported primary use (e.g. 'Commute', 'Pleasure', 'Business').
    public let primaryUse: String?
    /// Policy this vehicle is listed under. Cross-links to uplink:Policy.id.
    public let policyId: String?
    /// Per-vehicle premium contribution to the policy, when the source provides it.
    public let premium: String?

    public init(id: String, vin: String? = nil, year: Int, make: String, model: String, bodyStyle: String? = nil, primaryUse: String? = nil, policyId: String? = nil, premium: String? = nil) {
        self.id = id
        self.vin = vin
        self.year = year
        self.make = make
        self.model = model
        self.bodyStyle = bodyStyle
        self.primaryUse = primaryUse
        self.policyId = policyId
        self.premium = premium
    }
}
