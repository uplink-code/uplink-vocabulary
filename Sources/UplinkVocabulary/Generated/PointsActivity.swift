// Generated from vocabulary/schemas/PointsActivity.json by vocabulary/codegen — do not edit.

/// One earn, redemption, or adjustment on a rewards balance. Positive amounts add to the balance; negative amounts spend it. Links back to the booking that produced it when the provider says which.
public struct PointsActivity: VocabularyEntity {
    public static let vocabularyType = "uplink:PointsActivity/v1"

    /// Date the activity posted, provider-formatted.
    public let date: String
    /// Provider label for the activity ('Flight SFO-AUS', 'Award redemption', 'Partner bonus').
    public let description: String
    /// Signed change to the balance. Negative for redemptions and expirations.
    public let amount: Double
    /// 'points' | 'miles' | provider-specific. Matches the LoyaltyAccount balance unit.
    public let unit: String
    /// 'flight' | 'hotel' | 'partner' | 'bonus' | 'redemption' | 'expiration' | 'adjustment' | provider-specific. Free-form.
    public let category: String?
    /// Confirmation code of the Reservation this activity came from, when shown.
    public let reservationConfirmationCode: String?
    /// Running balance after this activity, when the provider shows it.
    public let balanceAfter: Double?

    public init(date: String, description: String, amount: Double, unit: String, category: String? = nil, reservationConfirmationCode: String? = nil, balanceAfter: Double? = nil) {
        self.date = date
        self.description = description
        self.amount = amount
        self.unit = unit
        self.category = category
        self.reservationConfirmationCode = reservationConfirmationCode
        self.balanceAfter = balanceAfter
    }
}
