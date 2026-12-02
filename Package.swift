// swift-tools-version: 6.0
import PackageDescription

let package = Package(
    name: "UplinkVocabulary",
    platforms: [.iOS(.v16), .macOS(.v13)],
    products: [
        .library(name: "UplinkVocabulary", targets: ["UplinkVocabulary"]),
    ],
    targets: [
        .target(name: "UplinkVocabulary"),
        .testTarget(name: "UplinkVocabularyTests", dependencies: ["UplinkVocabulary"]),
    ]
)
