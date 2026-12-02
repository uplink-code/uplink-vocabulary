// Generated from vocabulary/schemas/Policy.json by vocabulary/codegen — do not edit.

public struct Driver: Codable, Hashable, Sendable {
    /// Carrier-issued driver id.
    public let id: String?
    public let fullName: String
    /// Carrier's role label (e.g. 'Named insured', 'Excluded driver').
    public let description: String?
    public let status: String?
    public let licenseState: String?
    /// When the driver was added to the policy. Provider-formatted.
    public let addDate: String?

    public init(id: String? = nil, fullName: String, description: String? = nil, status: String? = nil, licenseState: String? = nil, addDate: String? = nil) {
        self.id = id
        self.fullName = fullName
        self.description = description
        self.status = status
        self.licenseState = licenseState
        self.addDate = addDate
    }
}

/// Carrier loyalty tier for the policyholder (e.g. Progressive's 'Diamond').
public struct PolicyLoyalty: Codable, Hashable, Sendable {
    public let name: String?
    public let description: String?

    public init(name: String? = nil, description: String? = nil) {
        self.name = name
        self.description = description
    }
}

/// Safe-driver deductible reduction program state, when the carrier offers one.
public struct DeductibleSavingsBank: Codable, Hashable, Sendable {
    /// Banked amount, human-formatted with currency.
    public let balance: String?
    /// Deductible the balance applies to, human-formatted with currency.
    public let deductible: String?
    public let eligible: Bool?
    public let enrolled: Bool?

    public init(balance: String? = nil, deductible: String? = nil, eligible: Bool? = nil, enrolled: Bool? = nil) {
        self.balance = balance
        self.deductible = deductible
        self.eligible = eligible
        self.enrolled = enrolled
    }
}

/// A single insurance policy on a customer account. Vertical-agnostic: works for auto, home, renters, life, umbrella, boat, RV, etc. The `kind` field carries the line of business.
public struct Policy: VocabularyEntity {
    public static let vocabularyType = "uplink:Policy/v1"

    /// Carrier-issued policy number. Stable identifier.
    public let id: String
    /// Line of business (e.g. 'Auto', 'Home', 'Renters', 'Umbrella'). Free-form — carriers name lines differently.
    public let kind: String
    /// Human-readable policy status (e.g. 'Active', 'Cancelled', 'Pending renewal').
    public let status: String
    /// Human-formatted total policy premium for the current term (e.g. '$734.00'). Includes currency.
    public let premium: String?
    /// Start of the current policy term.
    public let effectiveDate: String?
    /// End of the current policy term. Auto-renewal typically kicks in around this date.
    public let expirationDate: String?
    /// Canonical policy management URL on the carrier's site, if applicable.
    public let url: String?
    /// Coverage line items on this policy. Includes both policy-level items (roadside, umbrella liability) and subject-scoped items (per-vehicle collision, per-dwelling dwelling coverage). Distinguish via `Coverage.subjectId`: nil means policy-level.
    public let coverages: [Coverage]?
    /// Drivers listed on the policy (auto lines).
    public let drivers: [Driver]?
    /// Mailing or risk address on the policy.
    public let address: PostalAddress?
    /// Carrier loyalty tier for the policyholder (e.g. Progressive's 'Diamond').
    public let loyalty: PolicyLoyalty?
    /// Safe-driver deductible reduction program state, when the carrier offers one.
    public let deductibleSavingsBank: DeductibleSavingsBank?

    public init(id: String, kind: String, status: String, premium: String? = nil, effectiveDate: String? = nil, expirationDate: String? = nil, url: String? = nil, coverages: [Coverage]? = nil, drivers: [Driver]? = nil, address: PostalAddress? = nil, loyalty: PolicyLoyalty? = nil, deductibleSavingsBank: DeductibleSavingsBank? = nil) {
        self.id = id
        self.kind = kind
        self.status = status
        self.premium = premium
        self.effectiveDate = effectiveDate
        self.expirationDate = expirationDate
        self.url = url
        self.coverages = coverages
        self.drivers = drivers
        self.address = address
        self.loyalty = loyalty
        self.deductibleSavingsBank = deductibleSavingsBank
    }
}
