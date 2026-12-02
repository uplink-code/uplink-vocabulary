// Generated from vocabulary/schemas/Discount.json by vocabulary/codegen — do not edit.

/// A discount on an account: one it receives now or one it qualifies for, such as autopay, paperless billing, loyalty or bundle savings.
public struct Discount: VocabularyEntity {
    public static let vocabularyType = "uplink:Discount/v1"

    /// Discount name as the provider shows it (e.g. 'Auto Pay and Paper-Free Billing Discount').
    public let description: String
    /// Savings per `period`, human-formatted with currency (e.g. '$10.00').
    public let amount: String?
    /// How often the savings apply, free-form (e.g. 'monthly', 'annual', 'per bill').
    public let period: String?
    /// Whether the account receives the discount now.
    public let isApplied: Bool
    /// Whether the account qualifies for a discount it does not receive yet.
    public let isEligible: Bool?
    /// What the account must do to get it (e.g. 'Enroll in autopay').
    public let requirement: String?
    /// Provider page where the user can act on it.
    public let actionUrl: String?
    /// The line, meter or policy it applies to. Absent when it applies to the whole account.
    public let subjectId: String?

    public init(description: String, amount: String? = nil, period: String? = nil, isApplied: Bool, isEligible: Bool? = nil, requirement: String? = nil, actionUrl: String? = nil, subjectId: String? = nil) {
        self.description = description
        self.amount = amount
        self.period = period
        self.isApplied = isApplied
        self.isEligible = isEligible
        self.requirement = requirement
        self.actionUrl = actionUrl
        self.subjectId = subjectId
    }
}
