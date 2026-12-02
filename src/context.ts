// JSON-LD @context map for the uplink semantic vocabulary. Payloads
// annotated with annotate() carry this inline so consumers (LLMs,
// partners, dashboards) can dereference `uplink:*` type identifiers
// against a stable vocabulary URL and reuse schema.org where possible.
//
// Keep in sync with the $id values in the sibling *.json JSON Schemas.

export const UplinkVocabBase = 'https://models.uplink.build/v1#' as const
export const SchemaOrgBase = 'https://schema.org/' as const

export const UplinkContext = {
  '@version': 1.1,
  uplink: UplinkVocabBase,
  schema: SchemaOrgBase,

  AccountIdentity: 'uplink:AccountIdentity/v1',
  AggregateStat: 'uplink:AggregateStat/v1',
  Bill: 'uplink:Bill/v1',
  Claim: 'uplink:Claim/v1',
  ConnectedApp: 'uplink:ConnectedApp/v1',
  Coverage: 'uplink:Coverage/v1',
  DeductibleStatus: 'uplink:DeductibleStatus/v1',
  Discount: 'uplink:Discount/v1',
  Employment: 'uplink:Employment/v1',
  FileReference: 'uplink:FileReference/v1',
  FinancialAccount: 'uplink:FinancialAccount/v1',
  HealthMember: 'uplink:HealthMember/v1',
  LoyaltyAccount: 'uplink:LoyaltyAccount/v1',
  MusicAlbum: 'uplink:MusicAlbum/v1',
  MusicArtist: 'uplink:MusicArtist/v1',
  Order: 'uplink:Order/v1',
  PaymentMethod: 'uplink:PaymentMethod/v1',
  Paystub: 'uplink:Paystub/v1',
  PointsActivity: 'uplink:PointsActivity/v1',
  Policy: 'uplink:Policy/v1',
  PostalAddress: 'uplink:PostalAddress/v1',
  Reservation: 'uplink:Reservation/v1',
  Route: 'uplink:Route/v1',
  SportsActivity: 'uplink:SportsActivity/v1',
  StreamingActivity: 'uplink:StreamingActivity/v1',
  Subscription: 'uplink:Subscription/v1',
  SubscriptionMembers: 'uplink:SubscriptionMembers/v1',
  TaxForm: 'uplink:TaxForm/v1',
  Transaction: 'uplink:Transaction/v1',
  Usage: 'uplink:Usage/v1',
  Vehicle: 'uplink:Vehicle/v1',
  Voucher: 'uplink:Voucher/v1',

  Organization: 'schema:Organization',
} as const

export type UplinkContextType = typeof UplinkContext
