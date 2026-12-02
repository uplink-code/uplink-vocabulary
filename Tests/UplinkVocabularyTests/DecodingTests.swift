import Foundation
import Testing
@testable import UplinkVocabulary

private func decode<T: Decodable>(_ type: T.Type, _ json: String) throws -> T {
    try JSONDecoder().decode(type, from: Data(json.utf8))
}

@Test func decodesRequiredAndOptionalFields() throws {
    let stub = try decode(Paystub.self, #"{"id": "p1", "netAmount": "$1,000.00"}"#)
    #expect(stub.id == "p1")
    #expect(stub.netAmount == "$1,000.00")
    #expect(stub.payDate == nil)
    #expect(Paystub.vocabularyType == "uplink:Paystub/v1")
}

@Test func missingRequiredFieldFails() {
    #expect(throws: DecodingError.self) { try decode(Paystub.self, #"{"netAmount": "$1"}"#) }
}

@Test func enumsDecodeKnownAndUnknownValues() throws {
    let known = try decode(Paystub.self, #"{"id": "p1", "paymentMethod": "check"}"#)
    #expect(known.paymentMethod == .check)
    let unknown = try decode(Paystub.self, #"{"id": "p1", "paymentMethod": "crypto"}"#)
    #expect(unknown.paymentMethod?.rawValue == "crypto")
}

@Test func numberOrStringDecodesEither() throws {
    let stats = try decode(
        [AggregateStat].self,
        #"[{"label": "a", "value": 12.5}, {"label": "b", "value": "5:42 /km"}]"#
    )
    #expect(stats.map(\.value) == [.number(12.5), .string("5:42 /km")])
}

@Test func freeFormObjectsDecodeAsJSONValue() throws {
    let plan = try decode(
        SubscriptionPlan.self,
        #"{"id": "duo", "features": {"accounts": 2, "hifi": true, "tags": ["x", null]}}"#
    )
    #expect(plan.features?["accounts"] == .number(2))
    #expect(plan.features?["hifi"] == .bool(true))
    #expect(plan.features?["tags"] == .array([.string("x"), .null]))
}

@Test func encodingRoundTrips() throws {
    let stub = Paystub(id: "p1", paymentMethod: .deposit, earnings: [EarningLine(label: "Regular", amount: "$1")])
    let data = try JSONEncoder().encode(stub)
    #expect(try JSONDecoder().decode(Paystub.self, from: data) == stub)
}
