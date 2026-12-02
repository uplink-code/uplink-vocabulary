// Generated from vocabulary/schemas/DeductibleStatus.json by vocabulary/codegen — do not edit.

/// One accumulator: amount met toward a target, in plan currency.
public struct DeductibleLine: Codable, Hashable, Sendable {
    public let met: Double
    public let target: Double
    public let remaining: Double
    public let isMet: Bool

    public init(met: Double, target: Double, remaining: Double, isMet: Bool) {
        self.met = met
        self.target = target
        self.remaining = remaining
        self.isMet = isMet
    }
}

/// Deductible and out-of-pocket maximum for one scope (individual or family).
public struct DeductibleBucket: Codable, Hashable, Sendable {
    public let deductible: DeductibleLine?
    public let outOfPocketMax: DeductibleLine?

    public init(deductible: DeductibleLine? = nil, outOfPocketMax: DeductibleLine? = nil) {
        self.deductible = deductible
        self.outOfPocketMax = outOfPocketMax
    }
}

/// One member's deductible and out-of-pocket accumulators for a benefit period, individual and family.
public struct DeductibleStatus: VocabularyEntity {
    public static let vocabularyType = "uplink:DeductibleStatus/v1"

    /// Matches HealthMember.memberIdentifier.
    public let memberId: String
    public let memberName: String
    /// Network tier the accumulators apply to (e.g. 'In-Network', 'Out-of-Network').
    public let networkCategory: String
    public let periodBeginDate: String?
    public let periodEndDate: String?
    public let individual: DeductibleBucket
    public let family: DeductibleBucket

    public init(memberId: String, memberName: String, networkCategory: String, periodBeginDate: String? = nil, periodEndDate: String? = nil, individual: DeductibleBucket, family: DeductibleBucket) {
        self.memberId = memberId
        self.memberName = memberName
        self.networkCategory = networkCategory
        self.periodBeginDate = periodBeginDate
        self.periodEndDate = periodEndDate
        self.individual = individual
        self.family = family
    }
}
