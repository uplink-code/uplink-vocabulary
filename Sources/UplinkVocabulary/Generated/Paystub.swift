// Generated from vocabulary/schemas/Paystub.json by vocabulary/codegen — do not edit.

/// How the employer disbursed the pay: paper check or direct deposit.
public struct DisbursementMethod: RawRepresentable, Codable, Hashable, Sendable {
    public let rawValue: String
    public init(rawValue: String) { self.rawValue = rawValue }

    public static let check = DisbursementMethod(rawValue: "check")
    public static let deposit = DisbursementMethod(rawValue: "deposit")
}

public struct EarningLine: Codable, Hashable, Sendable {
    /// Provider-supplied earning label (e.g. 'Regular', 'Overtime', 'Sick', 'Holiday').
    public let label: String
    /// Amount for this line, human-formatted with currency.
    public let amount: String
    /// Year-to-date total for this earning category.
    public let ytdAmount: String?
    /// Hours associated with this line (applicable to hourly earnings).
    public let hours: String?
    /// Pay rate for this line (e.g. '$24.50/hr').
    public let rate: String?

    public init(label: String, amount: String, ytdAmount: String? = nil, hours: String? = nil, rate: String? = nil) {
        self.label = label
        self.amount = amount
        self.ytdAmount = ytdAmount
        self.hours = hours
        self.rate = rate
    }
}

/// Deduction group. Taxes = federal/state/FICA. Benefits = health, dental, vision. Retirement = 401(k), Roth, HSA. Other = garnishments, uniform, misc.
public struct DeductionCategory: RawRepresentable, Codable, Hashable, Sendable {
    public let rawValue: String
    public init(rawValue: String) { self.rawValue = rawValue }

    public static let taxes = DeductionCategory(rawValue: "taxes")
    public static let benefits = DeductionCategory(rawValue: "benefits")
    public static let retirement = DeductionCategory(rawValue: "retirement")
    public static let other = DeductionCategory(rawValue: "other")
}

public struct DeductionLine: Codable, Hashable, Sendable {
    /// Deduction group. Taxes = federal/state/FICA. Benefits = health, dental, vision. Retirement = 401(k), Roth, HSA. Other = garnishments, uniform, misc.
    public let category: DeductionCategory?
    /// Provider-supplied deduction label (e.g. 'Federal Income Tax', 'Medical - Blue Cross', '401(k) Pre-Tax').
    public let label: String
    /// Deduction amount for this period, human-formatted with currency.
    public let amount: String
    /// Year-to-date deduction total for this line.
    public let ytdAmount: String?

    public init(category: DeductionCategory? = nil, label: String, amount: String, ytdAmount: String? = nil) {
        self.category = category
        self.label = label
        self.amount = amount
        self.ytdAmount = ytdAmount
    }
}

/// A single pay statement. Emitted by payroll connectors after normalizing each provider's per-period pay data. Monetary amounts are human-formatted strings (e.g. '$1,240.50') because payroll data typically flows into UIs verbatim and preserving the provider's currency + precision avoids reformatting drift; consumers doing math should parse.
public struct Paystub: VocabularyEntity {
    public static let vocabularyType = "uplink:Paystub/v1"

    /// Stable identifier from the source system. Combined with an Employment context, uniquely identifies a paystub across refreshes.
    public let id: String
    /// The check / direct-deposit date this statement covers. Optional because some providers occasionally emit paystubs without a settled pay date (e.g. scheduled but unfunded runs).
    public let payDate: String?
    /// Start of the pay period this statement covers.
    public let periodStart: String?
    /// End of the pay period this statement covers.
    public let periodEnd: String?
    /// Gross earnings for the period, human-formatted with currency (e.g. '$4,230.00').
    public let grossAmount: String?
    /// Take-home pay for the period after deductions + taxes.
    public let netAmount: String?
    /// Year-to-date gross earnings as of this statement.
    public let ytdGrossAmount: String?
    /// Year-to-date take-home pay as of this statement.
    public let ytdNetAmount: String?
    /// Hours worked in this period, if the source tracks them (typically hourly employees). Free-form string to preserve provider precision (e.g. '80.00', '72.5').
    public let hours: String?
    /// How the employer disbursed the pay: paper check or direct deposit.
    public let paymentMethod: DisbursementMethod?
    /// Per-line earnings breakdown (regular, overtime, bonus, PTO, etc.). Order matches how the provider surfaces them on the statement.
    public let earnings: [EarningLine]?
    /// Per-line deductions (taxes, benefits, retirement, garnishments). `category` groups them so consumers can present tax withholdings separately from benefit elections.
    public let deductions: [DeductionLine]?
    /// The statement as the provider renders it, typically a PDF.
    public let file: FileReference?

    public init(id: String, payDate: String? = nil, periodStart: String? = nil, periodEnd: String? = nil, grossAmount: String? = nil, netAmount: String? = nil, ytdGrossAmount: String? = nil, ytdNetAmount: String? = nil, hours: String? = nil, paymentMethod: DisbursementMethod? = nil, earnings: [EarningLine]? = nil, deductions: [DeductionLine]? = nil, file: FileReference? = nil) {
        self.id = id
        self.payDate = payDate
        self.periodStart = periodStart
        self.periodEnd = periodEnd
        self.grossAmount = grossAmount
        self.netAmount = netAmount
        self.ytdGrossAmount = ytdGrossAmount
        self.ytdNetAmount = ytdNetAmount
        self.hours = hours
        self.paymentMethod = paymentMethod
        self.earnings = earnings
        self.deductions = deductions
        self.file = file
    }
}
