// Generated from vocabulary/schemas/FileReference.json by vocabulary/codegen — do not edit.

/// A file the connector downloaded during the run, kept in the session's history rather than copied into the output. The bytes travelled through the relay as a `page.request` response; `flowId` names that flow, and the invocation's session id locates it.
public struct FileReference: VocabularyEntity {
    public static let vocabularyType = "uplink:FileReference/v1"

    /// Suggested filename for saving (e.g. 'gusto-w2-2025.pdf').
    public let filename: String
    /// Media type of the content (e.g. 'application/pdf').
    public let contentType: String
    /// The relay flow whose response body is the file, as eight hex digits, the way the Console and session history spell it.
    public let flowId: String
    /// Size of the file in bytes.
    public let bytes: Int?

    public init(filename: String, contentType: String, flowId: String, bytes: Int? = nil) {
        self.filename = filename
        self.contentType = contentType
        self.flowId = flowId
        self.bytes = bytes
    }
}
