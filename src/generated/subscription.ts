// Generated from schemas/Subscription.json by codegen/main.ts — do not edit.

import { z } from 'zod'

export const SubscriptionType = 'uplink:Subscription/v1' as const

export const SubscriptionPlanSchema = z.object({
  id: z
    .string()
    .optional()
    .describe(
      'Provider-stable plan id. Matches `Subscription.typeId` semantics.',
    ),
  description: z.string().optional().describe('Human-readable plan name.'),
  amount: z.string().optional().describe('Provider-formatted price.'),
  billingCycle: z
    .string()
    .optional()
    .describe("'monthly' | 'annual' | provider-specific string. Free-form."),
  features: z
    .record(z.string(), z.unknown())
    .optional()
    .describe(
      'Provider-shape features map — free-form because features vary wildly by vertical (streaming quality, seat count, ad-supported flag, storage caps, ...).',
    ),
})

export type SubscriptionPlan = z.infer<typeof SubscriptionPlanSchema>

export const SubscriptionUsageSchema = z
  .object({
    description: z
      .string()
      .optional()
      .describe(
        "What's being metered ('Premium accounts', 'Storage', 'Concurrent streams').",
      ),
    limit: z
      .number()
      .optional()
      .describe('Max allowed under the current plan.'),
    used: z.number().optional().describe('Current usage.'),
    unit: z
      .string()
      .optional()
      .describe("'USERS' | 'GB' | 'STREAMS' | provider-specific. Free-form."),
  })
  .describe(
    'Optional consumption-vs-limit snapshot for plans with quotas (family seat count, storage GB, minutes used). Omit for tier-only subscriptions with no numeric cap.',
  )

export type SubscriptionUsage = z.infer<typeof SubscriptionUsageSchema>

export const PendingCancelSchema = z
  .object({
    isPending: z.boolean().optional(),
    startDate: z
      .string()
      .optional()
      .describe('Provider-formatted date the cancellation becomes effective.'),
  })
  .describe(
    "Set when the account has scheduled a cancellation that hasn't taken effect yet.",
  )

export type PendingCancel = z.infer<typeof PendingCancelSchema>

export const PendingPauseSchema = z
  .object({
    isPending: z.boolean().optional(),
    endDate: z
      .string()
      .optional()
      .describe('Provider-formatted date the pause is scheduled to end.'),
  })
  .describe(
    "Set when the account has scheduled a pause. Providers that don't offer pause omit this entirely.",
  )

export type PendingPause = z.infer<typeof PendingPauseSchema>

export const PendingPlanChangeSchema = z
  .object({
    isPending: z.boolean().optional(),
    typeId: z.string().optional(),
    description: z.string().optional(),
    amount: z.string().optional(),
    startDate: z
      .string()
      .optional()
      .describe('Provider-formatted date the new plan takes effect.'),
  })
  .describe(
    "Set when the account has scheduled a plan switch that hasn't taken effect yet.",
  )

export type PendingPlanChange = z.infer<typeof PendingPlanChangeSchema>

export const SubscriptionPaymentMethodSchema = z
  .object({
    description: z
      .string()
      .describe("Human-formatted summary ('Visa ending in 1234')."),
    brand: z.string().optional(),
    lastFour: z.string().optional(),
  })
  .describe('Instrument the subscription bills to, as the provider shows it.')

export type SubscriptionPaymentMethod = z.infer<
  typeof SubscriptionPaymentMethodSchema
>

export const SubscriptionPaymentSchema = z.object({
  date: z
    .string()
    .optional()
    .describe(
      'Charge date. ISO 8601 when the provider gives a parseable date.',
    ),
  amount: z
    .string()
    .optional()
    .describe('Charge amount, human-formatted with currency.'),
})

export type SubscriptionPayment = z.infer<typeof SubscriptionPaymentSchema>

export const SubscriptionSchema = z
  .object({
    status: z
      .string()
      .describe(
        "Current lifecycle status. Free-form (providers use different vocab: 'active', 'cancelled', 'paused', 'trial', 'past_due', 'former_member'). Consumers should map to their own state machine.",
      ),
    typeId: z
      .string()
      .optional()
      .describe(
        "Provider-stable plan identifier the account is currently on (e.g. 'standard-ads', 'premium', 'family_premium_v2'). Useful as a join key against `availablePlans[].id`.",
      ),
    description: z
      .string()
      .optional()
      .describe(
        "Human-readable plan name ('Standard with ads', 'Premium', 'Duo Premium').",
      ),
    amount: z
      .string()
      .optional()
      .describe(
        "Provider-formatted price for the current plan (e.g. '$15.99', '€9.99/mo'). Cycle inferred by convention or `billingCycle` on `availablePlans`; consumers wanting a strict numeric price should parse.",
      ),
    freeTrial: z
      .boolean()
      .optional()
      .describe(
        "Whether the account is currently in a promotional / free-trial period. Absent when the provider doesn't distinguish.",
      ),
    availablePlans: z
      .array(SubscriptionPlanSchema)
      .optional()
      .describe(
        "Plans the account is eligible to switch to right now. Excludes restricted (student, employee) plans the account can't qualify for. Empty when the provider doesn't expose a plan menu.",
      ),
    usage: SubscriptionUsageSchema.optional(),
    pendingCancel: PendingCancelSchema.optional(),
    pendingPause: PendingPauseSchema.optional(),
    pendingPlanChange: PendingPlanChangeSchema.optional(),
    id: z
      .string()
      .optional()
      .describe('Provider subscription id. Stable across refreshes.'),
    name: z
      .string()
      .optional()
      .describe("Product name (e.g. 'Amazon Prime', 'Spotify Premium')."),
    billingCycle: z
      .string()
      .optional()
      .describe("Billing period (e.g. 'monthly', 'yearly'). Free-form."),
    renewalDate: z
      .string()
      .optional()
      .describe('Next renewal / charge date. Absent once cancelled.'),
    cancellationDate: z
      .string()
      .optional()
      .describe('Date the subscription ended or will end.'),
    paymentMethod: SubscriptionPaymentMethodSchema.optional(),
    paymentHistory: z
      .array(SubscriptionPaymentSchema)
      .optional()
      .describe('Past charges, most-recent first.'),
    providedBy: z
      .string()
      .optional()
      .describe(
        "Another plan or partner that includes or pays for this subscription (e.g. 'Google One', 'Verizon', 'Chase'). The user isn't billed for it directly; `amount` is their own cost when given.",
      ),
    billedThrough: z
      .string()
      .optional()
      .describe(
        "Platform that collects the payment when it isn't the provider itself (e.g. 'Google Play', 'Apple', a mobile carrier). Where a cancel or card change happens.",
      ),
    manageUrl: z
      .string()
      .optional()
      .describe('Page where the user manages the subscription.'),
  })
  .describe(
    'Current subscription state for a service (Netflix, Spotify, HBO, YouTube Premium, etc.). Captures the tier the account is on, its status, pending changes (cancel / pause / plan-switch), and the plan menu the account is eligible to switch to. Vertical-agnostic across streaming / SaaS / periodicals.',
  )

export type Subscription = z.infer<typeof SubscriptionSchema>
