// Generated from vocabulary/schemas/SportsActivity.json by vocabulary/codegen — do not edit.

/// Activity kind. Free-form 'other' for anything outside the canonical list.
public struct SportsActivityKind: RawRepresentable, Codable, Hashable, Sendable {
    public let rawValue: String
    public init(rawValue: String) { self.rawValue = rawValue }

    public static let run = SportsActivityKind(rawValue: "run")
    public static let ride = SportsActivityKind(rawValue: "ride")
    public static let walk = SportsActivityKind(rawValue: "walk")
    public static let swim = SportsActivityKind(rawValue: "swim")
    public static let hike = SportsActivityKind(rawValue: "hike")
    public static let workout = SportsActivityKind(rawValue: "workout")
    public static let other = SportsActivityKind(rawValue: "other")
}

/// A single completed sports activity — run, ride, workout, etc.
public struct SportsActivity: VocabularyEntity {
    public static let vocabularyType = "uplink:SportsActivity/v1"

    /// Stable identifier from the source platform.
    public let id: String
    /// Activity kind. Free-form 'other' for anything outside the canonical list.
    public let type: SportsActivityKind
    /// User-supplied title (e.g. 'Morning Run').
    public let name: String?
    /// Activity start timestamp (ISO 8601).
    public let startedAt: String
    /// Elapsed time in seconds.
    public let durationSeconds: Int
    /// Total distance in meters. Omit for non-distance activities (yoga, strength).
    public let distanceMeters: Double?
    /// Total elevation gain in meters.
    public let elevationGainMeters: Double?
    /// Average heart rate in BPM, if the source captures it.
    public let averageHeartRate: Double?
    public let calories: Double?
    /// Canonical URL of the activity on the source platform.
    public let url: String?

    public init(id: String, type: SportsActivityKind, name: String? = nil, startedAt: String, durationSeconds: Int, distanceMeters: Double? = nil, elevationGainMeters: Double? = nil, averageHeartRate: Double? = nil, calories: Double? = nil, url: String? = nil) {
        self.id = id
        self.type = type
        self.name = name
        self.startedAt = startedAt
        self.durationSeconds = durationSeconds
        self.distanceMeters = distanceMeters
        self.elevationGainMeters = elevationGainMeters
        self.averageHeartRate = averageHeartRate
        self.calories = calories
        self.url = url
    }
}
