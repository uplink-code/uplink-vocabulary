// Generated from vocabulary/schemas/Bill.json by vocabulary/codegen — do not edit.

public struct BillPayment: Codable, Hashable, Sendable {
    /// Date the charge cleared. Provider-formatted.
    public let date: String
    /// Charge amount, human-formatted with currency.
    public let amount: String
    /// Optional per-line status ('paid', 'refunded', 'declined'). Absent means paid.
    public let status: String?

    public init(date: String, amount: String, status: String? = nil) {
        self.date = date
        self.amount = amount
        self.status = status
    }
}

public struct BillItem: Codable, Hashable, Sendable {
    /// Human-readable label for the line item (e.g. 'Premium plan', 'Family add-on', 'Netflix — Standard with ads').
    public let description: String
    /// Line item amount, human-formatted with currency.
    public let amount: String

    public init(description: String, amount: String) {
        self.description = description
        self.amount = amount
    }
}

public struct BillGroupCharge: Codable, Hashable, Sendable {
    /// Charge label.
    public let description: String
    /// Charge amount, human-formatted with currency.
    public let amount: String
    /// Section the charge sits in (e.g. 'Plan', 'Devices', 'Taxes and fees').
    public let category: String?
    /// Provider page explaining the charge.
    public let detailUrl: String?

    public init(description: String, amount: String, category: String? = nil, detailUrl: String? = nil) {
        self.description = description
        self.amount = amount
        self.category = category
        self.detailUrl = detailUrl
    }
}

public struct BillGroup: Codable, Hashable, Sendable {
    /// Id of the line, meter or service (e.g. a phone number). Absent for shared or account-level charges.
    public let subjectId: String?
    /// Group label (e.g. 'Jane · (555) 010-1234', 'Account charges').
    public let title: String
    /// Device, model or service name.
    public let subtitle: String?
    /// Group subtotal, human-formatted with currency.
    public let amount: String?
    public let charges: [BillGroupCharge]

    public init(subjectId: String? = nil, title: String, subtitle: String? = nil, amount: String? = nil, charges: [BillGroupCharge]) {
        self.subjectId = subjectId
        self.title = title
        self.subtitle = subtitle
        self.amount = amount
        self.charges = charges
    }
}

/// Recurring billing snapshot for an account. Captures the next-due amount, historical payments, and the line items on the current period. Applies broadly beyond streaming (subscriptions, utilities, telecom, insurance premium schedules).
public struct Bill: VocabularyEntity {
    public static let vocabularyType = "uplink:Bill/v1"

    /// Provider-scoped account identifier this bill belongs to (username, member id, account number). Stable across billing cycles; used to correlate multiple Bill snapshots for the same account over time.
    public let sourceId: String
    /// Whether the provider will automatically charge the primary PaymentMethod on the due date. Omit when the provider doesn't distinguish.
    public let autopayEnabled: Bool?
    /// Due date of the next scheduled bill. Provider-formatted string (e.g. 'YYYY-MM-DD' or 'M/D/YYYY') — parse defensively.
    public let nextBillDate: String?
    /// Amount that will be charged on `nextBillDate`. Human-formatted with currency (e.g. '$15.99').
    public let nextBillAmount: String?
    /// Prior payments, most-recent first. Each entry is a completed charge — carriers include partial refunds and adjustments here at their discretion.
    public let paymentHistory: [BillPayment]?
    /// Line items composing the CURRENT (next-due) bill. Empty when the provider only exposes a total. Useful for bill breakdown UI.
    public let currentPeriodItems: [BillItem]?
    /// The current bill itemized by line, meter or service, with a group for account-level or shared charges. Complements currentPeriodItems for providers that group their statements.
    public let currentPeriodGroups: [BillGroup]?

    public init(sourceId: String, autopayEnabled: Bool? = nil, nextBillDate: String? = nil, nextBillAmount: String? = nil, paymentHistory: [BillPayment]? = nil, currentPeriodItems: [BillItem]? = nil, currentPeriodGroups: [BillGroup]? = nil) {
        self.sourceId = sourceId
        self.autopayEnabled = autopayEnabled
        self.nextBillDate = nextBillDate
        self.nextBillAmount = nextBillAmount
        self.paymentHistory = paymentHistory
        self.currentPeriodItems = currentPeriodItems
        self.currentPeriodGroups = currentPeriodGroups
    }
}
