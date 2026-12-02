// Generated from vocabulary/schemas/Employment.json by vocabulary/codegen — do not edit.

public struct Employer: Codable, Hashable, Sendable {
    /// Legal or trade name of the employer as it appears on paystubs.
    public let name: String
    public let address: PostalAddress?

    public init(name: String, address: PostalAddress? = nil) {
        self.name = name
        self.address = address
    }
}

/// Employment classification. Free-form on the wire — payroll providers name these differently — but constrained to a canonical set consumers can switch on.
public struct EmployeeType: RawRepresentable, Codable, Hashable, Sendable {
    public let rawValue: String
    public init(rawValue: String) { self.rawValue = rawValue }

    public static let fulltime = EmployeeType(rawValue: "fulltime")
    public static let parttime = EmployeeType(rawValue: "parttime")
    public static let contract = EmployeeType(rawValue: "contract")
    public static let temporary = EmployeeType(rawValue: "temporary")
    public static let student = EmployeeType(rawValue: "student")
    public static let seasonal = EmployeeType(rawValue: "seasonal")
    public static let intern = EmployeeType(rawValue: "intern")
}

/// Unit for `income`. Consumers combine income + incomeType to compute normalized annual comparisons.
public struct IncomeType: RawRepresentable, Codable, Hashable, Sendable {
    public let rawValue: String
    public init(rawValue: String) { self.rawValue = rawValue }

    public static let hourly = IncomeType(rawValue: "hourly")
    public static let daily = IncomeType(rawValue: "daily")
    public static let weekly = IncomeType(rawValue: "weekly")
    public static let monthly = IncomeType(rawValue: "monthly")
    public static let yearly = IncomeType(rawValue: "yearly")
}

public struct PayAccount: Codable, Hashable, Sendable {
    /// User- or provider-assigned nickname for the account (e.g. 'Checking', 'Primary').
    public let name: String?
    /// Bank account type where wages are deposited (e.g. 'checking', 'savings').
    public let accountType: String?
    /// ACH routing number identifying the receiving institution. Nine digits in the US.
    public let routingNumber: String?
    /// Partially masked account number, typically the last four digits (e.g. '••••1234'). Full account numbers are never included.
    public let accountNumberMasked: String?
    /// Human-formatted deposit amount per paycheck when the employee splits pay across multiple accounts. Undefined means 'the remainder' — this account receives whatever is left after other fixed splits.
    public let distributionAmount: String?

    public init(name: String? = nil, accountType: String? = nil, routingNumber: String? = nil, accountNumberMasked: String? = nil, distributionAmount: String? = nil) {
        self.name = name
        self.accountType = accountType
        self.routingNumber = routingNumber
        self.accountNumberMasked = accountNumberMasked
        self.distributionAmount = distributionAmount
    }
}

/// A snapshot of one employment relationship — employer identity, role, income, and status. Emitted by payroll connectors (Gusto, ADP, Workday, Paychex, etc.). Vertical-agnostic within payroll: works for W-2 employees, contractors, part-time, seasonal, and intern arrangements via `employeeType`.
public struct Employment: VocabularyEntity {
    public static let vocabularyType = "uplink:Employment/v1"

    public let employer: Employer
    /// Current job title (e.g. 'Senior Software Engineer').
    public let jobTitle: String?
    /// Employment classification. Free-form on the wire — payroll providers name these differently — but constrained to a canonical set consumers can switch on.
    public let employeeType: EmployeeType?
    /// Human-readable current status (e.g. 'active', 'terminated', 'on leave'). Free-form because providers use inconsistent labels.
    public let employeeStatus: String?
    /// Current compensation amount, denominated per `incomeType` unit. E.g. `85000` with `incomeType: 'yearly'` means $85,000/year; `24.50` with `incomeType: 'hourly'` means $24.50/hour.
    public let income: Double?
    /// Unit for `income`. Consumers combine income + incomeType to compute normalized annual comparisons.
    public let incomeType: IncomeType?
    /// How often the employer runs payroll (e.g. 'weekly', 'biweekly', 'semimonthly', 'monthly'). Provider-specific; consumers switch on the common values.
    public let payCycle: String?
    /// Employment start / hire date on the current role.
    public let startDate: String?
    /// Employee's date of birth, when the source exposes it.
    public let dateOfBirth: String?
    /// Direct-deposit destinations for wages. Order is not significant. Absent for check-only employees.
    public let accounts: [PayAccount]?

    public init(employer: Employer, jobTitle: String? = nil, employeeType: EmployeeType? = nil, employeeStatus: String? = nil, income: Double? = nil, incomeType: IncomeType? = nil, payCycle: String? = nil, startDate: String? = nil, dateOfBirth: String? = nil, accounts: [PayAccount]? = nil) {
        self.employer = employer
        self.jobTitle = jobTitle
        self.employeeType = employeeType
        self.employeeStatus = employeeStatus
        self.income = income
        self.incomeType = incomeType
        self.payCycle = payCycle
        self.startDate = startDate
        self.dateOfBirth = dateOfBirth
        self.accounts = accounts
    }
}
