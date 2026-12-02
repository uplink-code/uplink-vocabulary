// Generated from vocabulary/schemas/StreamingActivity.json by vocabulary/codegen — do not edit.

public struct StreamingWatch: Codable, Hashable, Sendable {
    /// Primary title of the content (series title for episodes, movie title for movies).
    public let title: String
    /// Episode title when the content is a series episode. Absent for movies / single-item content.
    public let episodeTitle: String?
    /// Provider-formatted season/episode label ('Season 3: Episode 5', 'S3:E5'). Free-form because providers format inconsistently.
    public let seasonDescriptor: String?
    /// Provider-stable identifier for the specific piece of content watched. Kept as string for the same reason `profileId` is.
    public let contentId: String?
    /// Provider-stable identifier for the parent series (when the watched content is an episode). Absent for movies.
    public let seriesId: String?
    /// Timestamp of this consumption event, provider-formatted.
    public let watchedAt: String?

    public init(title: String, episodeTitle: String? = nil, seasonDescriptor: String? = nil, contentId: String? = nil, seriesId: String? = nil, watchedAt: String? = nil) {
        self.title = title
        self.episodeTitle = episodeTitle
        self.seasonDescriptor = seasonDescriptor
        self.contentId = contentId
        self.seriesId = seriesId
        self.watchedAt = watchedAt
    }
}

/// Content-consumption snapshot for one profile on a streaming service (Netflix profile, Spotify listening context, HBO viewer, YouTube watch history). Groups the recent watches/listens under the profile they belong to so consumers can render per-profile detail without joining flat lists client-side.
public struct StreamingActivity: VocabularyEntity {
    public static let vocabularyType = "uplink:StreamingActivity/v1"

    /// Provider-stable identifier for the profile (Netflix profile GUID, Spotify username, etc.). Kept as a string to accommodate providers with non-numeric IDs.
    public let profileId: String
    /// Display name the provider shows for this profile ('Scott', 'Kids'). Empty when the provider doesn't expose it (single-profile services).
    public let profileName: String?
    /// Timestamp of the most-recent content-consumption event for this profile, provider-formatted (usually ISO-8601). Convenient for sorting; equal to `recentWatches[0].watchedAt` when watches is non-empty.
    public let lastWatchedAt: String?
    /// Recent content-consumption events, most-recent first. Providers cap this differently — consumers should not treat the array length as the total lifetime count. Length 0 is legal (fresh profile, never watched anything).
    public let recentWatches: [StreamingWatch]

    public init(profileId: String, profileName: String? = nil, lastWatchedAt: String? = nil, recentWatches: [StreamingWatch]) {
        self.profileId = profileId
        self.profileName = profileName
        self.lastWatchedAt = lastWatchedAt
        self.recentWatches = recentWatches
    }
}
