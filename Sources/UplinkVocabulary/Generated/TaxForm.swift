// Generated from vocabulary/schemas/TaxForm.json by vocabulary/codegen — do not edit.

/// IRS form type. Grows as connectors add more (1099-NEC, W-2c, ...).
public struct TaxFormKind: RawRepresentable, Codable, Hashable, Sendable {
    public let rawValue: String
    public init(rawValue: String) { self.rawValue = rawValue }

    public static let w2 = TaxFormKind(rawValue: "W-2")
}

/// A tax form issued to the user (W-2 today), as the original document. Emitted by payroll connectors; box values are not parsed out.
public struct TaxForm: VocabularyEntity {
    public static let vocabularyType = "uplink:TaxForm/v1"

    /// Stable identifier from the source system. Uniquely identifies the form across refreshes.
    public let id: String
    /// IRS form type. Grows as connectors add more (1099-NEC, W-2c, ...).
    public let formType: TaxFormKind
    /// Tax year the form reports on (e.g. 2025).
    public let taxYear: Int?
    /// The form as issued, typically a PDF.
    public let file: FileReference

    public init(id: String, formType: TaxFormKind, taxYear: Int? = nil, file: FileReference) {
        self.id = id
        self.formType = formType
        self.taxYear = taxYear
        self.file = file
    }
}
