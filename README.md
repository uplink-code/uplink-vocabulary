# Uplink Vocabulary

Canonical types for the data [Uplink](https://uplink.build) connectors return: `uplink:Subscription`, `uplink:Bill`, `uplink:Policy`, and more. Apps handle each type once, whichever connector produced it. See the [vocabulary docs](https://docs.uplink.build/vocabulary/overview) for every type.

Each type is a [JSON Schema](https://json-schema.org) (draft 2020-12) in [`schemas/`](schemas). Its `$id` is the type identifier, such as `uplink:Paystub/v1`. The TypeScript and Swift packages are generated from these schemas.

## TypeScript

```sh
npm install @uplink-code/vocabulary zod
```

```ts
import { PaystubSchema, type Paystub } from '@uplink-code/vocabulary'

const paystub: Paystub = PaystubSchema.parse(data)
```

The JSON Schemas ship in the package at `@uplink-code/vocabulary/schemas/*.json`.

## Swift

```swift
.package(url: "https://github.com/uplink-code/uplink-vocabulary", from: "0.7.0")
```

Add the `UplinkVocabulary` product to your target.

```swift
import UplinkVocabulary

let paystub = try JSONDecoder().decode(Paystub.self, from: data)
Paystub.vocabularyType // "uplink:Paystub/v1"
```

Enums decode values they don't know instead of failing, so a new case in the vocabulary doesn't break older apps.

## Versions

npm versions and Swift tags match: `0.7.0` on npm is tag `0.7.0` here. Once a type ships, its shape is frozen at `v1`. New types and new optional fields are additive. A breaking change becomes a new version of the type (`uplink:Route/v2`).

## Development

The schemas are the source of truth. After editing one, regenerate the zod and Swift code and commit it:

```sh
npm ci
npm run generate
npm test
swift test
```

CI fails if the generated code is stale. Every nested object and enum needs a `title`, which becomes its generated type name.

To release, bump `version` in `package.json` on `main`. The publish workflow publishes to npm and tags the same version.

## License

[MIT](LICENSE)
