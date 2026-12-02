// Generated from vocabulary/schemas/Voucher.json by vocabulary/codegen — do not edit.

/// A stored credit or entitlement the customer holds with a provider — airline eCredit or travel fund, hotel free-night certificate, companion certificate, upgrade certificate, gift card. Captures what it is worth, who can use it, and when it expires.
public struct Voucher: VocabularyEntity {
    public static let vocabularyType = "uplink:Voucher/v1"

    /// Certificate, voucher, or ticket number as the provider shows it. Kept as a string.
    public let id: String
    /// 'credit' (cash-value travel credit or eCredit) | 'free-night' | 'companion' | 'upgrade' | 'gift-card' | 'coupon' | provider-specific. Free-form.
    public let kind: String
    /// Provider label ('eCredit', 'Travel Fund', 'Free Night Reward', 'Companion Certificate').
    public let description: String
    /// 'available' | 'partially used' | 'used' | 'expired' | 'pending' | provider-specific. Free-form.
    public let status: String?
    /// Remaining value, human-formatted ('$153.40', '1 free night', '1 upgrade'). Omit when the provider shows none.
    public let value: String?
    /// Value when issued, human-formatted, when it differs from `value`.
    public let originalValue: String?
    /// ISO 4217 code when `value` is money ('USD').
    public let currency: String?
    /// Date issued, provider-formatted.
    public let issuedOn: String?
    /// Last date it can be used, provider-formatted. The field consumers watch.
    public let expiresOn: String?
    /// Name the voucher is issued to, when it is name-locked.
    public let holder: String?
    /// Confirmation code of the Reservation it came from (a cancelled or changed booking), when shown.
    public let reservationConfirmationCode: String?
    /// Usage rules as the provider words them ('Valid on Delta-marketed flights only').
    public let restrictions: String?
    /// Page on the provider where the voucher can be viewed or applied.
    public let url: String?

    public init(id: String, kind: String, description: String, status: String? = nil, value: String? = nil, originalValue: String? = nil, currency: String? = nil, issuedOn: String? = nil, expiresOn: String? = nil, holder: String? = nil, reservationConfirmationCode: String? = nil, restrictions: String? = nil, url: String? = nil) {
        self.id = id
        self.kind = kind
        self.description = description
        self.status = status
        self.value = value
        self.originalValue = originalValue
        self.currency = currency
        self.issuedOn = issuedOn
        self.expiresOn = expiresOn
        self.holder = holder
        self.reservationConfirmationCode = reservationConfirmationCode
        self.restrictions = restrictions
        self.url = url
    }
}
