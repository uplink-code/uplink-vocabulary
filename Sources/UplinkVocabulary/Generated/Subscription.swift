// Generated from vocabulary/schemas/Subscription.json by vocabulary/codegen — do not edit.

public struct SubscriptionPlan: Codable, Hashable, Sendable {
    /// Provider-stable plan id. Matches `Subscription.typeId` semantics.
    public let id: String?
    /// Human-readable plan name.
    public let description: String?
    /// Provider-formatted price.
    public let amount: String?
    /// 'monthly' | 'annual' | provider-specific string. Free-form.
    public let billingCycle: String?
    /// Provider-shape features map — free-form because features vary wildly by vertical (streaming quality, seat count, ad-supported flag, storage caps, ...).
    public let features: [String: JSONValue]?

    public init(id: String? = nil, description: String? = nil, amount: String? = nil, billingCycle: String? = nil, features: [String: JSONValue]? = nil) {
        self.id = id
        self.description = description
        self.amount = amount
        self.billingCycle = billingCycle
        self.features = features
    }
}

/// Optional consumption-vs-limit snapshot for plans with quotas (family seat count, storage GB, minutes used). Omit for tier-only subscriptions with no numeric cap.
public struct SubscriptionUsage: Codable, Hashable, Sendable {
    /// What's being metered ('Premium accounts', 'Storage', 'Concurrent streams').
    public let description: String?
    /// Max allowed under the current plan.
    public let limit: Double?
    /// Current usage.
    public let used: Double?
    /// 'USERS' | 'GB' | 'STREAMS' | provider-specific. Free-form.
    public let unit: String?

    public init(description: String? = nil, limit: Double? = nil, used: Double? = nil, unit: String? = nil) {
        self.description = description
        self.limit = limit
        self.used = used
        self.unit = unit
    }
}

/// Set when the account has scheduled a cancellation that hasn't taken effect yet.
public struct PendingCancel: Codable, Hashable, Sendable {
    public let isPending: Bool?
    /// Provider-formatted date the cancellation becomes effective.
    public let startDate: String?

    public init(isPending: Bool? = nil, startDate: String? = nil) {
        self.isPending = isPending
        self.startDate = startDate
    }
}

/// Set when the account has scheduled a pause. Providers that don't offer pause omit this entirely.
public struct PendingPause: Codable, Hashable, Sendable {
    public let isPending: Bool?
    /// Provider-formatted date the pause is scheduled to end.
    public let endDate: String?

    public init(isPending: Bool? = nil, endDate: String? = nil) {
        self.isPending = isPending
        self.endDate = endDate
    }
}

/// Set when the account has scheduled a plan switch that hasn't taken effect yet.
public struct PendingPlanChange: Codable, Hashable, Sendable {
    public let isPending: Bool?
    public let typeId: String?
    public let description: String?
    public let amount: String?
    /// Provider-formatted date the new plan takes effect.
    public let startDate: String?

    public init(isPending: Bool? = nil, typeId: String? = nil, description: String? = nil, amount: String? = nil, startDate: String? = nil) {
        self.isPending = isPending
        self.typeId = typeId
        self.description = description
        self.amount = amount
        self.startDate = startDate
    }
}

/// Instrument the subscription bills to, as the provider shows it.
public struct SubscriptionPaymentMethod: Codable, Hashable, Sendable {
    /// Human-formatted summary ('Visa ending in 1234').
    public let description: String
    public let brand: String?
    public let lastFour: String?

    public init(description: String, brand: String? = nil, lastFour: String? = nil) {
        self.description = description
        self.brand = brand
        self.lastFour = lastFour
    }
}

public struct SubscriptionPayment: Codable, Hashable, Sendable {
    /// Charge date. ISO 8601 when the provider gives a parseable date.
    public let date: String?
    /// Charge amount, human-formatted with currency.
    public let amount: String?

    public init(date: String? = nil, amount: String? = nil) {
        self.date = date
        self.amount = amount
    }
}

/// Current subscription state for a service (Netflix, Spotify, HBO, YouTube Premium, etc.). Captures the tier the account is on, its status, pending changes (cancel / pause / plan-switch), and the plan menu the account is eligible to switch to. Vertical-agnostic across streaming / SaaS / periodicals.
public struct Subscription: VocabularyEntity {
    public static let vocabularyType = "uplink:Subscription/v1"

    /// Current lifecycle status. Free-form (providers use different vocab: 'active', 'cancelled', 'paused', 'trial', 'past_due', 'former_member'). Consumers should map to their own state machine.
    public let status: String
    /// Provider-stable plan identifier the account is currently on (e.g. 'standard-ads', 'premium', 'family_premium_v2'). Useful as a join key against `availablePlans[].id`.
    public let typeId: String?
    /// Human-readable plan name ('Standard with ads', 'Premium', 'Duo Premium').
    public let description: String?
    /// Provider-formatted price for the current plan (e.g. '$15.99', '€9.99/mo'). Cycle inferred by convention or `billingCycle` on `availablePlans`; consumers wanting a strict numeric price should parse.
    public let amount: String?
    /// Whether the account is currently in a promotional / free-trial period. Absent when the provider doesn't distinguish.
    public let freeTrial: Bool?
    /// Plans the account is eligible to switch to right now. Excludes restricted (student, employee) plans the account can't qualify for. Empty when the provider doesn't expose a plan menu.
    public let availablePlans: [SubscriptionPlan]?
    /// Optional consumption-vs-limit snapshot for plans with quotas (family seat count, storage GB, minutes used). Omit for tier-only subscriptions with no numeric cap.
    public let usage: SubscriptionUsage?
    /// Set when the account has scheduled a cancellation that hasn't taken effect yet.
    public let pendingCancel: PendingCancel?
    /// Set when the account has scheduled a pause. Providers that don't offer pause omit this entirely.
    public let pendingPause: PendingPause?
    /// Set when the account has scheduled a plan switch that hasn't taken effect yet.
    public let pendingPlanChange: PendingPlanChange?
    /// Provider subscription id. Stable across refreshes.
    public let id: String?
    /// Product name (e.g. 'Amazon Prime', 'Spotify Premium').
    public let name: String?
    /// Billing period (e.g. 'monthly', 'yearly'). Free-form.
    public let billingCycle: String?
    /// Next renewal / charge date. Absent once cancelled.
    public let renewalDate: String?
    /// Date the subscription ended or will end.
    public let cancellationDate: String?
    /// Instrument the subscription bills to, as the provider shows it.
    public let paymentMethod: SubscriptionPaymentMethod?
    /// Past charges, most-recent first.
    public let paymentHistory: [SubscriptionPayment]?
    /// Another plan or partner that includes or pays for this subscription (e.g. 'Google One', 'Verizon', 'Chase'). The user isn't billed for it directly; `amount` is their own cost when given.
    public let providedBy: String?
    /// Platform that collects the payment when it isn't the provider itself (e.g. 'Google Play', 'Apple', a mobile carrier). Where a cancel or card change happens.
    public let billedThrough: String?
    /// Page where the user manages the subscription.
    public let manageUrl: String?

    public init(status: String, typeId: String? = nil, description: String? = nil, amount: String? = nil, freeTrial: Bool? = nil, availablePlans: [SubscriptionPlan]? = nil, usage: SubscriptionUsage? = nil, pendingCancel: PendingCancel? = nil, pendingPause: PendingPause? = nil, pendingPlanChange: PendingPlanChange? = nil, id: String? = nil, name: String? = nil, billingCycle: String? = nil, renewalDate: String? = nil, cancellationDate: String? = nil, paymentMethod: SubscriptionPaymentMethod? = nil, paymentHistory: [SubscriptionPayment]? = nil, providedBy: String? = nil, billedThrough: String? = nil, manageUrl: String? = nil) {
        self.status = status
        self.typeId = typeId
        self.description = description
        self.amount = amount
        self.freeTrial = freeTrial
        self.availablePlans = availablePlans
        self.usage = usage
        self.pendingCancel = pendingCancel
        self.pendingPause = pendingPause
        self.pendingPlanChange = pendingPlanChange
        self.id = id
        self.name = name
        self.billingCycle = billingCycle
        self.renewalDate = renewalDate
        self.cancellationDate = cancellationDate
        self.paymentMethod = paymentMethod
        self.paymentHistory = paymentHistory
        self.providedBy = providedBy
        self.billedThrough = billedThrough
        self.manageUrl = manageUrl
    }
}
