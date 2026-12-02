// Generated from vocabulary/schemas/AggregateStat.json by vocabulary/codegen — do not edit.

public struct AggregateStatDirection: RawRepresentable, Codable, Hashable, Sendable {
    public let rawValue: String
    public init(rawValue: String) { self.rawValue = rawValue }

    public static let up = AggregateStatDirection(rawValue: "up")
    public static let down = AggregateStatDirection(rawValue: "down")
    public static let flat = AggregateStatDirection(rawValue: "flat")
}

/// Change vs. the comparable prior period. Optional.
public struct AggregateStatDelta: Codable, Hashable, Sendable {
    public let value: Double
    public let unit: String?
    public let direction: AggregateStatDirection
    /// Prior period being compared against (e.g. 'vs. last week').
    public let periodLabel: String?

    public init(value: Double, unit: String? = nil, direction: AggregateStatDirection, periodLabel: String? = nil) {
        self.value = value
        self.unit = unit
        self.direction = direction
        self.periodLabel = periodLabel
    }
}

public struct AggregateStatBreakdown: Codable, Hashable, Sendable {
    public let label: String
    public let value: NumberOrString
    public let unit: String?

    public init(label: String, value: NumberOrString, unit: String? = nil) {
        self.label = label
        self.value = value
        self.unit = unit
    }
}

/// A single scalar metric with an optional delta vs. a comparable prior period. Generic — used for weekly-totals, month-to-date, YTD, quarter-over-quarter, etc. across fitness, banking, payroll, and any other quantitative domain.
public struct AggregateStat: VocabularyEntity {
    public static let vocabularyType = "uplink:AggregateStat/v1"

    /// Human-readable name of the metric (e.g. 'Total distance this week', 'Net pay YTD', 'Watched hours').
    public let label: String
    /// The measurement. Numeric if the metric is quantitative; string if it's already pre-formatted with unit (e.g. '$1,240.50', '32.4 mi'). Consumers can pick display style based on type.
    public let value: NumberOrString
    /// Unit for the value when value is a number. Blank if value is already formatted.
    public let unit: String?
    /// Human-friendly time-window (e.g. 'This week', 'Last 30 days', '2026 YTD').
    public let periodLabel: String?
    /// Change vs. the comparable prior period. Optional.
    public let delta: AggregateStatDelta?
    /// Optional detail rows for consumers that render the stat with a drill-down (e.g. mileage per activity type).
    public let breakdown: [AggregateStatBreakdown]?

    public init(label: String, value: NumberOrString, unit: String? = nil, periodLabel: String? = nil, delta: AggregateStatDelta? = nil, breakdown: [AggregateStatBreakdown]? = nil) {
        self.label = label
        self.value = value
        self.unit = unit
        self.periodLabel = periodLabel
        self.delta = delta
        self.breakdown = breakdown
    }
}
