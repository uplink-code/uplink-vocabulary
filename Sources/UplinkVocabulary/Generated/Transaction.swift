// Generated from vocabulary/schemas/Transaction.json by vocabulary/codegen — do not edit.

public struct TransactionCategory: Codable, Hashable, Sendable {
    /// Broad category as the institution labels it (e.g. 'Food & Drink').
    public let primary: String
    /// Finer category when given (e.g. 'Restaurants').
    public let detailed: String?

    public init(primary: String, detailed: String? = nil) {
        self.primary = primary
        self.detailed = detailed
    }
}

/// How the transaction was made, when known.
public struct TransactionPaymentChannel: RawRepresentable, Codable, Hashable, Sendable {
    public let rawValue: String
    public init(rawValue: String) { self.rawValue = rawValue }

    public static let online = TransactionPaymentChannel(rawValue: "online")
    public static let inStore = TransactionPaymentChannel(rawValue: "in store")
    public static let other = TransactionPaymentChannel(rawValue: "other")
}

public struct TransactionLocation: Codable, Hashable, Sendable {
    /// Street address.
    public let address: String?
    /// City.
    public let city: String?
    /// State or region.
    public let region: String?
    /// Postal code.
    public let postalCode: String?
    /// ISO 3166-1 alpha-2 country code.
    public let country: String?

    public init(address: String? = nil, city: String? = nil, region: String? = nil, postalCode: String? = nil, country: String? = nil) {
        self.address = address
        self.city = city
        self.region = region
        self.postalCode = postalCode
        self.country = country
    }
}

/// A movement of money on a FinancialAccount. Modelled on Plaid's Transaction so it generalizes across institutions. Positive amounts are money leaving the account (purchases, withdrawals, fees); negative amounts are money coming in (deposits, refunds, card payments).
public struct Transaction: VocabularyEntity {
    public static let vocabularyType = "uplink:Transaction/v1"

    /// Provider-stable transaction identifier.
    public let id: String
    /// The FinancialAccount.id this transaction belongs to.
    public let accountId: String
    /// Amount in the transaction's currency. Positive: money out of the account. Negative: money in.
    public let amount: Double
    /// ISO 4217 currency code (e.g. 'USD').
    public let isoCurrencyCode: String
    /// Posted date, or for a pending transaction the date it occurred. YYYY-MM-DD.
    public let date: String
    /// Date the institution authorized it, usually when the purchase happened. Prefer it for display when present. YYYY-MM-DD.
    public let authorizedDate: String?
    /// True while the transaction has not settled; its amount and description may still change.
    public let pending: Bool
    /// On a posted transaction, the id of the pending transaction it replaced, when the institution links them.
    public let pendingTransactionId: String?
    /// The institution's description of the transaction, as shown on the statement.
    public let description: String
    /// Clean merchant name when the institution provides one (e.g. 'Starbucks').
    public let merchantName: String?
    public let category: TransactionCategory?
    /// The institution's kind of transaction, free-form (e.g. 'ach debit', 'atm', 'check', 'fee', 'transfer', 'interest').
    public let transactionCode: String?
    /// How the transaction was made, when known.
    public let paymentChannel: TransactionPaymentChannel?
    /// Check number for a check transaction.
    public let checkNumber: String?
    /// Account balance after this transaction, when the institution shows it.
    public let runningBalance: Double?
    public let location: TransactionLocation?
    /// Four-digit ISO 18245 merchant category code for a card transaction, when given.
    public let merchantCategoryCode: String?
    /// Last digits of the card used, when the account has several cards (e.g. an authorized user's).
    public let cardMask: String?

    public init(id: String, accountId: String, amount: Double, isoCurrencyCode: String, date: String, authorizedDate: String? = nil, pending: Bool, pendingTransactionId: String? = nil, description: String, merchantName: String? = nil, category: TransactionCategory? = nil, transactionCode: String? = nil, paymentChannel: TransactionPaymentChannel? = nil, checkNumber: String? = nil, runningBalance: Double? = nil, location: TransactionLocation? = nil, merchantCategoryCode: String? = nil, cardMask: String? = nil) {
        self.id = id
        self.accountId = accountId
        self.amount = amount
        self.isoCurrencyCode = isoCurrencyCode
        self.date = date
        self.authorizedDate = authorizedDate
        self.pending = pending
        self.pendingTransactionId = pendingTransactionId
        self.description = description
        self.merchantName = merchantName
        self.category = category
        self.transactionCode = transactionCode
        self.paymentChannel = paymentChannel
        self.checkNumber = checkNumber
        self.runningBalance = runningBalance
        self.location = location
        self.merchantCategoryCode = merchantCategoryCode
        self.cardMask = cardMask
    }
}
