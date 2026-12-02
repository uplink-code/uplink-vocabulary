// Generated from vocabulary/schemas/Claim.json by vocabulary/codegen — do not edit.

/// An insurance claim — open or closed, first-party or third-party. Applies across auto, property, and specialty lines.
public struct Claim: VocabularyEntity {
    public static let vocabularyType = "uplink:Claim/v1"

    /// Carrier claim number. Stable identifier. Includes the century + year prefix when the carrier presents them as a combined display id.
    public let id: String
    /// Human-readable claim status (e.g. 'Open', 'Closed', 'In review', 'Payment issued').
    public let status: String
    /// True when the carrier still considers the claim active.
    public let isOpen: Bool?
    /// When the incident that triggered the claim occurred.
    public let incidentDate: String?
    /// Short human-readable description of what happened (e.g. 'Collision with another vehicle', 'Windshield damage').
    public let factsOfLoss: String?
    /// Policy this claim is filed against.
    public let policyId: String?
    /// VIN of the involved vehicle, when applicable.
    public let vehicleVin: String?
    /// Human-friendly vehicle label (e.g. '2021 Chevrolet Silverado').
    public let vehicleDisplayName: String?
    /// Name of the driver involved, when known.
    public let driverName: String?
    /// True when a payout has been issued on this claim.
    public let hasPayout: Bool?
    /// Human-formatted total payout to date, when hasPayout is true.
    public let totalPayoutAmount: String?
    /// Repair status label when applicable (e.g. 'Estimating', 'In progress', 'Complete').
    public let repairStatus: String?
    /// Health: total billed by the provider, in plan currency.
    public let billedAmount: Double?
    /// Health: amount the member owes, in plan currency.
    public let memberResponsibility: Double?
    /// Health: whether the provider was in network (carrier code, e.g. 'IN', 'OUT').
    public let networkIndicator: String?
    /// Health: provider or facility that delivered the service.
    public let renderingProviderName: String?
    /// Health: specialty codes for the rendering provider.
    public let renderingProviderSpecialtyCodes: [String]?
    /// Health: service categories on the claim (e.g. 'Office Visit').
    public let serviceCategoryDescriptions: [String]?
    /// Health: number of explanation-of-benefits documents.
    public let eobCount: Int?

    public init(id: String, status: String, isOpen: Bool? = nil, incidentDate: String? = nil, factsOfLoss: String? = nil, policyId: String? = nil, vehicleVin: String? = nil, vehicleDisplayName: String? = nil, driverName: String? = nil, hasPayout: Bool? = nil, totalPayoutAmount: String? = nil, repairStatus: String? = nil, billedAmount: Double? = nil, memberResponsibility: Double? = nil, networkIndicator: String? = nil, renderingProviderName: String? = nil, renderingProviderSpecialtyCodes: [String]? = nil, serviceCategoryDescriptions: [String]? = nil, eobCount: Int? = nil) {
        self.id = id
        self.status = status
        self.isOpen = isOpen
        self.incidentDate = incidentDate
        self.factsOfLoss = factsOfLoss
        self.policyId = policyId
        self.vehicleVin = vehicleVin
        self.vehicleDisplayName = vehicleDisplayName
        self.driverName = driverName
        self.hasPayout = hasPayout
        self.totalPayoutAmount = totalPayoutAmount
        self.repairStatus = repairStatus
        self.billedAmount = billedAmount
        self.memberResponsibility = memberResponsibility
        self.networkIndicator = networkIndicator
        self.renderingProviderName = renderingProviderName
        self.renderingProviderSpecialtyCodes = renderingProviderSpecialtyCodes
        self.serviceCategoryDescriptions = serviceCategoryDescriptions
        self.eobCount = eobCount
    }
}
