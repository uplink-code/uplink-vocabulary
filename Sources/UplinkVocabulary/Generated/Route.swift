// Generated from vocabulary/schemas/Route.json by vocabulary/codegen — do not edit.

/// Start point in WGS84 lat/lon, if the source provides it.
public struct RouteCoords: Codable, Hashable, Sendable {
    public let lat: Double
    public let lng: Double

    public init(lat: Double, lng: Double) {
        self.lat = lat
        self.lng = lng
    }
}

/// A saved route on a fitness / mapping platform (e.g. Strava, Komoot, RideWithGPS).
public struct Route: VocabularyEntity {
    public static let vocabularyType = "uplink:Route/v1"

    /// Display title of the route.
    public let name: String
    /// Canonical URL on the source platform.
    public let url: String
    /// Human-formatted total distance (e.g. '18.4 km', '11.4 mi'). Unit belongs to the string.
    public let distance: String
    /// Human-formatted total elevation gain (e.g. '312 m', '1024 ft').
    public let elevation: String
    /// Estimated moving time in seconds, if the source provides it.
    public let durationSeconds: Double?
    /// Start point in WGS84 lat/lon, if the source provides it.
    public let startCoords: RouteCoords?
    /// When the route was saved / created on the source platform.
    public let createdAt: String?

    public init(name: String, url: String, distance: String, elevation: String, durationSeconds: Double? = nil, startCoords: RouteCoords? = nil, createdAt: String? = nil) {
        self.name = name
        self.url = url
        self.distance = distance
        self.elevation = elevation
        self.durationSeconds = durationSeconds
        self.startCoords = startCoords
        self.createdAt = createdAt
    }
}
