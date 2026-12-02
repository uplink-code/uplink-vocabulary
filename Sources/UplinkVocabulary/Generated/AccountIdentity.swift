// Generated from vocabulary/schemas/AccountIdentity.json by vocabulary/codegen — do not edit.

/// The profile of the signed-in account at a provider: who the account belongs to, as the provider shows it. Any field may be absent.
public struct AccountIdentity: VocabularyEntity {
    public static let vocabularyType = "uplink:AccountIdentity/v1"

    /// Provider id of the account (customer number, Google account id).
    public let accountId: String?
    /// Email address on the account.
    public let email: String?
    /// Name as the provider displays it.
    public let displayName: String?
    public let firstName: String?
    public let lastName: String?
    /// Phone number on the account, as the provider formats it.
    public let phone: String?
    /// Postal or service address on the account.
    public let address: PostalAddress?

    public init(accountId: String? = nil, email: String? = nil, displayName: String? = nil, firstName: String? = nil, lastName: String? = nil, phone: String? = nil, address: PostalAddress? = nil) {
        self.accountId = accountId
        self.email = email
        self.displayName = displayName
        self.firstName = firstName
        self.lastName = lastName
        self.phone = phone
        self.address = address
    }
}
