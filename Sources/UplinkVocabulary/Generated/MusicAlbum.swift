// Generated from vocabulary/schemas/MusicAlbum.json by vocabulary/codegen — do not edit.

/// An album saved to the user's library on a music service.
public struct MusicAlbum: VocabularyEntity {
    public static let vocabularyType = "uplink:MusicAlbum/v1"

    /// Provider album id.
    public let id: String
    /// Provider URI (e.g. 'spotify:album:…').
    public let uri: String
    public let name: String
    /// Provider id of the primary artist.
    public let artistId: String?
    public let artistName: String
    /// Release year.
    public let year: Int?
    public let imageUrl: String?
    public let savedAt: String?
    /// Web link to the album.
    public let url: String?

    public init(id: String, uri: String, name: String, artistId: String? = nil, artistName: String, year: Int? = nil, imageUrl: String? = nil, savedAt: String? = nil, url: String? = nil) {
        self.id = id
        self.uri = uri
        self.name = name
        self.artistId = artistId
        self.artistName = artistName
        self.year = year
        self.imageUrl = imageUrl
        self.savedAt = savedAt
        self.url = url
    }
}
