// Generated from vocabulary/schemas/SubscriptionMembers.json by vocabulary/codegen — do not edit.

public struct SubscriptionMember: Codable, Hashable, Sendable {
    /// Display name.
    public let name: String
    /// Provider username, when exposed.
    public let username: String?

    public init(name: String, username: String? = nil) {
        self.name = name
        self.username = username
    }
}

/// Seats and members on a shared subscription plan (family, duo). Empty members with maxCapacity 0 for individual plans.
public struct SubscriptionMembers: VocabularyEntity {
    public static let vocabularyType = "uplink:SubscriptionMembers/v1"

    public let memberCount: Int
    /// Seats the plan allows.
    public let maxCapacity: Int
    public let members: [SubscriptionMember]

    public init(memberCount: Int, maxCapacity: Int, members: [SubscriptionMember]) {
        self.memberCount = memberCount
        self.maxCapacity = maxCapacity
        self.members = members
    }
}
