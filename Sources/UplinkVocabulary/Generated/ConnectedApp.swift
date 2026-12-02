// Generated from vocabulary/schemas/ConnectedApp.json by vocabulary/codegen — do not edit.

/// A third-party app or website the user authorized to sign in with, or read data from, their account at this provider (Sign in with Apple, Google third-party access). One record per authorization.
public struct ConnectedApp: VocabularyEntity {
    public static let vocabularyType = "uplink:ConnectedApp/v1"

    /// Provider id of the authorization or app, when exposed.
    public let id: String?
    /// App or website name as the provider lists it.
    public let name: String
    /// Company or developer that owns the app.
    public let developer: String?
    /// When the user first authorized the app. ISO 8601 when parseable, otherwise provider-formatted.
    public let authorizedDate: String?
    /// Authorization state, free-form (e.g. 'active', 'expired', 'revoked'). Absent when the provider doesn't say.
    public let status: String?
    /// What the app can use, as the provider words it (e.g. 'Name', 'Email'). Absent when not exposed.
    public let access: [String]?
    /// Email address shared with the app, such as a private relay address, when exposed.
    public let sharedEmail: String?

    public init(id: String? = nil, name: String, developer: String? = nil, authorizedDate: String? = nil, status: String? = nil, access: [String]? = nil, sharedEmail: String? = nil) {
        self.id = id
        self.name = name
        self.developer = developer
        self.authorizedDate = authorizedDate
        self.status = status
        self.access = access
        self.sharedEmail = sharedEmail
    }
}
