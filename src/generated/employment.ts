// Generated from schemas/Employment.json by codegen/main.ts — do not edit.

import { z } from 'zod'
import { PostalAddressSchema } from './postal-address.ts'

export const EmploymentType = 'uplink:Employment/v1' as const

export const EmployerSchema = z.object({
  name: z
    .string()
    .describe('Legal or trade name of the employer as it appears on paystubs.'),
  address: PostalAddressSchema.optional(),
})

export type Employer = z.infer<typeof EmployerSchema>

export const EmployeeTypeSchema = z
  .enum([
    'fulltime',
    'parttime',
    'contract',
    'temporary',
    'student',
    'seasonal',
    'intern',
  ])
  .describe(
    'Employment classification. Free-form on the wire — payroll providers name these differently — but constrained to a canonical set consumers can switch on.',
  )

export type EmployeeType = z.infer<typeof EmployeeTypeSchema>

export const IncomeTypeSchema = z
  .enum(['hourly', 'daily', 'weekly', 'monthly', 'yearly'])
  .describe(
    'Unit for `income`. Consumers combine income + incomeType to compute normalized annual comparisons.',
  )

export type IncomeType = z.infer<typeof IncomeTypeSchema>

export const PayAccountSchema = z.object({
  name: z
    .string()
    .optional()
    .describe(
      "User- or provider-assigned nickname for the account (e.g. 'Checking', 'Primary').",
    ),
  accountType: z
    .string()
    .optional()
    .describe(
      "Bank account type where wages are deposited (e.g. 'checking', 'savings').",
    ),
  routingNumber: z
    .string()
    .optional()
    .describe(
      'ACH routing number identifying the receiving institution. Nine digits in the US.',
    ),
  accountNumberMasked: z
    .string()
    .optional()
    .describe(
      "Partially masked account number, typically the last four digits (e.g. '••••1234'). Full account numbers are never included.",
    ),
  distributionAmount: z
    .string()
    .optional()
    .describe(
      "Human-formatted deposit amount per paycheck when the employee splits pay across multiple accounts. Undefined means 'the remainder' — this account receives whatever is left after other fixed splits.",
    ),
})

export type PayAccount = z.infer<typeof PayAccountSchema>

export const EmploymentSchema = z
  .object({
    employer: EmployerSchema,
    jobTitle: z
      .string()
      .optional()
      .describe("Current job title (e.g. 'Senior Software Engineer')."),
    employeeType: EmployeeTypeSchema.optional(),
    employeeStatus: z
      .string()
      .optional()
      .describe(
        "Human-readable current status (e.g. 'active', 'terminated', 'on leave'). Free-form because providers use inconsistent labels.",
      ),
    income: z
      .number()
      .min(0)
      .optional()
      .describe(
        "Current compensation amount, denominated per `incomeType` unit. E.g. `85000` with `incomeType: 'yearly'` means $85,000/year; `24.50` with `incomeType: 'hourly'` means $24.50/hour.",
      ),
    incomeType: IncomeTypeSchema.optional(),
    payCycle: z
      .string()
      .optional()
      .describe(
        "How often the employer runs payroll (e.g. 'weekly', 'biweekly', 'semimonthly', 'monthly'). Provider-specific; consumers switch on the common values.",
      ),
    startDate: z
      .string()
      .optional()
      .describe('Employment start / hire date on the current role.'),
    dateOfBirth: z
      .string()
      .optional()
      .describe("Employee's date of birth, when the source exposes it."),
    accounts: z
      .array(PayAccountSchema)
      .optional()
      .describe(
        'Direct-deposit destinations for wages. Order is not significant. Absent for check-only employees.',
      ),
  })
  .describe(
    'A snapshot of one employment relationship — employer identity, role, income, and status. Emitted by payroll connectors (Gusto, ADP, Workday, Paychex, etc.). Vertical-agnostic within payroll: works for W-2 employees, contractors, part-time, seasonal, and intern arrangements via `employeeType`.',
  )

export type Employment = z.infer<typeof EmploymentSchema>
