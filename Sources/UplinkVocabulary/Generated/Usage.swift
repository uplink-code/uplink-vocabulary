// Generated from vocabulary/schemas/Usage.json by vocabulary/codegen — do not edit.

/// Metered use of something in one period against its allowance: data on a phone line, electricity on a meter, storage on a plan. Quantities are numeric in `unit`.
public struct Usage: VocabularyEntity {
    public static let vocabularyType = "uplink:Usage/v1"

    /// Provider id of the metered thing (phone number, meter id, account number); matches the Subscription.id or Bill.sourceId it belongs to when there is one.
    public let subjectId: String
    /// Human label for the metered thing (e.g. 'iPhone 15 · (555) 010-1234').
    public let subjectLabel: String?
    /// What is measured, free-form (e.g. 'data', 'voice', 'text', 'electricity', 'gas', 'water', 'storage').
    public let metric: String
    /// The provider's label for the meter.
    public let description: String?
    /// Amount used in the period, in `unit`.
    public let used: Double
    /// Allowance for the period, in `unit`. Absent when there is no cap.
    public let limit: Double?
    /// True when the plan sets no cap for this metric.
    public let isUnlimited: Bool?
    /// Unit of `used` and `limit`, free-form (e.g. 'GB', 'MB', 'minutes', 'messages', 'kWh').
    public let unit: String
    /// First day of the period, YYYY-MM-DD.
    public let periodStart: String?
    /// Last day of the period, YYYY-MM-DD.
    public let periodEnd: String?
    /// True while the period is still open and use is still accruing.
    public let isCurrentPeriod: Bool?

    public init(subjectId: String, subjectLabel: String? = nil, metric: String, description: String? = nil, used: Double, limit: Double? = nil, isUnlimited: Bool? = nil, unit: String, periodStart: String? = nil, periodEnd: String? = nil, isCurrentPeriod: Bool? = nil) {
        self.subjectId = subjectId
        self.subjectLabel = subjectLabel
        self.metric = metric
        self.description = description
        self.used = used
        self.limit = limit
        self.isUnlimited = isUnlimited
        self.unit = unit
        self.periodStart = periodStart
        self.periodEnd = periodEnd
        self.isCurrentPeriod = isCurrentPeriod
    }
}
