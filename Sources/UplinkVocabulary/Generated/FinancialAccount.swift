// Generated from vocabulary/schemas/FinancialAccount.json by vocabulary/codegen — do not edit.

/// Broad account category: depository (checking, savings), credit (cards), loan (mortgage, auto, student), investment (brokerage, retirement), or other.
public struct FinancialAccountType: RawRepresentable, Codable, Hashable, Sendable {
    public let rawValue: String
    public init(rawValue: String) { self.rawValue = rawValue }

    public static let depository = FinancialAccountType(rawValue: "depository")
    public static let credit = FinancialAccountType(rawValue: "credit")
    public static let loan = FinancialAccountType(rawValue: "loan")
    public static let investment = FinancialAccountType(rawValue: "investment")
    public static let other = FinancialAccountType(rawValue: "other")
}

public struct FinancialAccountBalances: Codable, Hashable, Sendable {
    /// Total funds in the account, or the amount owed on a credit or loan account (positive means owed).
    public let current: Double?
    /// Funds available to spend or withdraw, or remaining credit, as the institution reports it.
    public let available: Double?
    /// Credit limit on a credit account; overdraft limit on a deposit account when given.
    public let limit: Double?
    /// ISO 4217 currency code of the balances (e.g. 'USD').
    public let isoCurrencyCode: String
    /// When the institution last updated the balances, when it says.
    public let asOf: String?

    public init(current: Double? = nil, available: Double? = nil, limit: Double? = nil, isoCurrencyCode: String, asOf: String? = nil) {
        self.current = current
        self.available = available
        self.limit = limit
        self.isoCurrencyCode = isoCurrencyCode
        self.asOf = asOf
    }
}

/// Whether the account is held personally or by a business, when the institution says.
public struct FinancialAccountHolderCategory: RawRepresentable, Codable, Hashable, Sendable {
    public let rawValue: String
    public init(rawValue: String) { self.rawValue = rawValue }

    public static let personal = FinancialAccountHolderCategory(rawValue: "personal")
    public static let business = FinancialAccountHolderCategory(rawValue: "business")
}

/// An account held at a financial institution: a bank deposit account, credit card, loan or investment account. Modelled on Plaid's Account so it generalizes across institutions. Money is numeric with an ISO 4217 currency code.
public struct FinancialAccount: VocabularyEntity {
    public static let vocabularyType = "uplink:FinancialAccount/v1"

    /// Provider-stable account identifier. Stable across refreshes; transactions reference it as accountId.
    public let id: String
    /// Account name the institution or the user gave it (e.g. 'TOTAL CHECKING', 'Sapphire Preferred').
    public let name: String
    /// The institution's official product name, when it differs from name.
    public let officialName: String?
    /// Last 2-4 characters of the account number as the institution displays it (e.g. '1234').
    public let mask: String?
    /// Broad account category: depository (checking, savings), credit (cards), loan (mortgage, auto, student), investment (brokerage, retirement), or other.
    public let type: FinancialAccountType
    /// Specific kind within type, free-form (e.g. 'checking', 'savings', 'credit card', 'mortgage', 'auto', '401k').
    public let subtype: String?
    public let balances: FinancialAccountBalances?
    /// Whether the account is held personally or by a business, when the institution says.
    public let holderCategory: FinancialAccountHolderCategory?
    /// Account state as the institution reports it, free-form (e.g. 'open', 'closed', 'restricted'). Absent when not shown.
    public let status: String?

    public init(id: String, name: String, officialName: String? = nil, mask: String? = nil, type: FinancialAccountType, subtype: String? = nil, balances: FinancialAccountBalances? = nil, holderCategory: FinancialAccountHolderCategory? = nil, status: String? = nil) {
        self.id = id
        self.name = name
        self.officialName = officialName
        self.mask = mask
        self.type = type
        self.subtype = subtype
        self.balances = balances
        self.holderCategory = holderCategory
        self.status = status
    }
}
