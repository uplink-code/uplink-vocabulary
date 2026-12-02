// Generated from vocabulary/schemas/HealthMember.json by vocabulary/codegen — do not edit.

/// A person covered by a health plan: the subscriber or a dependent.
public struct HealthMember: VocabularyEntity {
    public static let vocabularyType = "uplink:HealthMember/v1"

    /// Carrier-issued member id. Stable across refreshes.
    public let memberIdentifier: String
    public let firstName: String
    public let lastName: String
    /// ISO 8601 date (YYYY-MM-DD).
    public let dateOfBirth: String?
    /// Carrier-reported gender code (e.g. 'F', 'M').
    public let gender: String?
    /// True for the plan subscriber; false for dependents.
    public let isSubscriber: Bool
    /// Carrier code for the member's coverage or relationship to the subscriber (e.g. 'MEDICAL', 'SPOUSE').
    public let relationshipCode: String?

    public init(memberIdentifier: String, firstName: String, lastName: String, dateOfBirth: String? = nil, gender: String? = nil, isSubscriber: Bool, relationshipCode: String? = nil) {
        self.memberIdentifier = memberIdentifier
        self.firstName = firstName
        self.lastName = lastName
        self.dateOfBirth = dateOfBirth
        self.gender = gender
        self.isSubscriber = isSubscriber
        self.relationshipCode = relationshipCode
    }
}
