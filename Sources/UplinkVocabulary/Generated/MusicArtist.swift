// Generated from vocabulary/schemas/MusicArtist.json by vocabulary/codegen — do not edit.

/// An artist the user follows on a music service.
public struct MusicArtist: VocabularyEntity {
    public static let vocabularyType = "uplink:MusicArtist/v1"

    /// Provider artist id.
    public let id: String
    /// Provider URI (e.g. 'spotify:artist:…').
    public let uri: String
    public let name: String
    public let imageUrl: String?
    public let followedAt: String?
    /// Web link to the artist.
    public let url: String?

    public init(id: String, uri: String, name: String, imageUrl: String? = nil, followedAt: String? = nil, url: String? = nil) {
        self.id = id
        self.uri = uri
        self.name = name
        self.imageUrl = imageUrl
        self.followedAt = followedAt
        self.url = url
    }
}
