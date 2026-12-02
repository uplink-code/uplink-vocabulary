// Generated from vocabulary/schemas/LoyaltyAccount.json by vocabulary/codegen — do not edit.

public struct PointsAmount: Codable, Hashable, Sendable {
    /// Numeric so consumers can sum and compare across programs.
    public let amount: Double
    /// 'points' | 'miles' | provider-specific ('Avios', 'Kicks').
    public let unit: String

    public init(amount: Double, unit: String) {
        self.amount = amount
        self.unit = unit
    }
}

public struct TierProgress: Codable, Hashable, Sendable {
    /// What is being counted ('Tier qualifying points', 'Qualifying flights', 'Nights').
    public let description: String
    /// Earned so far.
    public let current: Double
    /// Required to reach the next tier or milestone.
    public let target: Double?
    /// 'points' | 'miles' | 'flights' | 'nights' | 'dollars' | provider-specific.
    public let unit: String?
    /// Tier this meter unlocks when `target` is reached.
    public let nextTier: String?

    public init(description: String, current: Double, target: Double? = nil, unit: String? = nil, nextTier: String? = nil) {
        self.description = description
        self.current = current
        self.target = target
        self.unit = unit
        self.nextTier = nextTier
    }
}

/// One membership in a rewards program — airline miles, hotel points, retail rewards. Captures the balance, the elite tier, and progress toward the next tier so consumers can render a rewards card for any program the same way.
public struct LoyaltyAccount: VocabularyEntity {
    public static let vocabularyType = "uplink:LoyaltyAccount/v1"

    /// Program name as the provider brands it ('Rapid Rewards', 'SkyMiles', 'Hilton Honors').
    public let program: String
    /// Member or account number, kept as a string.
    public let memberId: String?
    /// Current elite status as the provider words it ('A-List Preferred', 'Gold Medallion', 'Diamond'). Omit when the program has no tiers or the member has none.
    public let tier: String?
    /// Date the current tier is held through, provider-formatted.
    public let tierExpiresOn: String?
    /// Redeemable balance right now.
    public let balance: PointsAmount
    /// Earned but not yet posted. Omit when the provider doesn't distinguish.
    public let pendingBalance: PointsAmount?
    /// Progress meters toward the next tier or a milestone. Each entry is one requirement the provider shows.
    public let progress: [TierProgress]?
    /// Account page on the provider.
    public let url: String?

    public init(program: String, memberId: String? = nil, tier: String? = nil, tierExpiresOn: String? = nil, balance: PointsAmount, pendingBalance: PointsAmount? = nil, progress: [TierProgress]? = nil, url: String? = nil) {
        self.program = program
        self.memberId = memberId
        self.tier = tier
        self.tierExpiresOn = tierExpiresOn
        self.balance = balance
        self.pendingBalance = pendingBalance
        self.progress = progress
        self.url = url
    }
}
